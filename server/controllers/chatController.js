// // server/controllers/chatController.js
// import pool from "../config/db.js";
// import { callOllamaChat } from "../config/ollama.js";


// const userCooldowns = new Map();
// const COOLDOWN_MS = 500; 

// export async function getConversations(req, res) {
//   const [rows] = await pool.query(
//     "SELECT * FROM conversations WHERE user_id=? ORDER BY updated_at DESC",
//     [req.user.id]
//   );
//   res.json({ conversations: rows });
// }

// export async function createConversation(req, res) {
//   const { title } = req.body;
//   const [result] = await pool.query(
//     "INSERT INTO conversations (user_id, title) VALUES (?,?)",
//     [req.user.id, title]
//   );
//   res.json({ conversationId: result.insertId });
// }

// export async function getMessages(req, res) {
//   const [rows] = await pool.query(
//     "SELECT * FROM messages WHERE conversation_id=? ORDER BY created_at ASC",
//     [req.params.id]
//   );
//   res.json({ messages: rows });
// }

// export async function postMessage(req, res) {
//   const { content } = req.body;
//   const convId = req.params.id;
//   const userId = req.user.id;

//   // cooldown check
//   const last = userCooldowns.get(userId) || 0;
//   const now = Date.now();
//   if (now - last < COOLDOWN_MS) {
//     return res.status(429).json({ reply: "You're sending messages too fast." });
//   }
//   userCooldowns.set(userId, now);

//   // Save user message
//   await pool.query(
//     "INSERT INTO messages (conversation_id, sender, content) VALUES (?,?,?)",
//     [convId, "user", content]
//   );

//   // Build AI context
//   const contextMessages = await buildContext(userId, convId, content);

//   // 🔥 OFFLINE AI CALL HERE
//   const reply = await callLocalAI(contextMessages);

//   // Save bot reply
//   await pool.query(
//     "INSERT INTO messages (conversation_id, sender, content) VALUES (?,?,?)",
//     [convId, "bot", reply]
//   );

//   res.json({ reply });
// }

// async function buildContext(userId, convId, latestUserMessage) {
//   const N = 10;
//   const [rows] = await pool.query(
//     "SELECT sender, content FROM messages WHERE conversation_id=? ORDER BY created_at DESC LIMIT ?",
//     [convId, N]
//   );

//   const recent = rows.reverse();

//   const searchTerm = latestUserMessage.split(/\s+/).slice(0, 6).join(" ");

//   const [docs] = await pool.query(
//     "SELECT extracted_text FROM documents WHERE user_id=? AND extracted_text LIKE ? LIMIT 3",
//     [userId, `%${searchTerm}%`]
//   );

//   let systemPrompt = "You are an offline AI assistant.";

//   if (docs.length > 0) {
//     const snippet = docs.map(d => d.extracted_text.slice(0, 800)).join("\n---\n");
//     systemPrompt += ` Use this document context:\n${snippet}`;
//   }

//   const messages = [{ role: "system", content: systemPrompt }];

//   for (const m of recent) {
//     messages.push({
//       role: m.sender === "user" ? "user" : "assistant",
//       content: m.content
//     });
//   }

//   messages.push({ role: "user", content: latestUserMessage });

//   return messages;
// }

// export async function deleteConversation(req, res) {
//   const convId = req.params.id;

//   await pool.query("DELETE FROM messages WHERE conversation_id=?", [convId]);
//   await pool.query(
//     "DELETE FROM conversations WHERE id=? AND user_id=?",
//     [convId, req.user.id]
//   );

//   res.json({ ok: true, message: "Chat cleared" });
// }


// export async function postMessageStream(req, res) {
//   const { content } = req.body;
//   const convId = req.params.id;
//   const userId = req.user.id;

//   try {
//     // Save user message
//     await pool.query(
//       "INSERT INTO messages (conversation_id, sender, content) VALUES (?,?,?)",
//       [convId, "user", content]
//     );

//     // Build AI context
//     const contextMessages = await buildContext(req.user.id, convId, content);

//     // Get AI reply from OLLAMA
//     const reply = await callOllamaChat(contextMessages);

//     // Save bot reply
//     await pool.query(
//       "INSERT INTO messages (conversation_id, sender, content) VALUES (?,?,?)",
//       [convId, "bot", reply]
//     );

//     // STREAMING RESPONSE
//     res.writeHead(200, {
//       "Content-Type": "text/plain; charset=utf-8",
//       "Cache-Control": "no-cache",
//       Connection: "keep-alive",
//     });

//     const chunkSize = 30;
//     for (let i = 0; i < reply.length; i += chunkSize) {
//       res.write(reply.slice(i, i + chunkSize));
//       await new Promise(r => setTimeout(r, 40));
//     }

//     res.end();

//   } catch (err) {
//     console.error("postMessageStream ERROR:", err);
//     res.status(500).json({ error: "Streaming failed" });
//   }
// }



// // Get conversation by ID (for frontend)
// export async function getConversationById(req, res) {
//   const convId = req.params.id;

//   try {
//     const [rows] = await pool.query(
//       "SELECT * FROM conversations WHERE id = ? AND user_id = ?",
//       [convId, req.user.id]
//     );

//     if (rows.length === 0) {
//       return res.status(404).json({ error: "Conversation not found" });
//     }

//     return res.json(rows[0]);

//   } catch (err) {
//     console.error("getConversationById Error:", err);
//     return res.status(500).json({ error: "Server error" });
//   }
// }






// // server/controllers/chatController.js
// import pool from "../config/db.js";
// import { callOllamaChat } from "../config/ollama.js";
// import { callOpenAIChat } from "../config/openai.js";

// const userCooldowns = new Map();
// const COOLDOWN_MS = 800;

// export async function getConversations(req, res) {
//   try {
//     const [rows] = await pool.query("SELECT id, title, created_at, updated_at FROM conversations WHERE user_id=? ORDER BY updated_at DESC LIMIT 50", [req.user.id]);
//     res.json({ conversations: rows });
//   } catch (err) {
//     console.error(err); res.status(500).json({ error: "Server error" });
//   }
// }

// export async function createConversation(req, res) {
//   try {
//     const { title } = req.body;
//     const [result] = await pool.query("INSERT INTO conversations (user_id, title) VALUES (?,?)", [req.user.id, title || null]);
//     res.json({ conversationId: result.insertId });
//   } catch (err) {
//     console.error(err); res.status(500).json({ error: "Server error" });
//   }
// }

// export async function getMessages(req, res) {
//   try {
//     const convId = Number(req.params.id);
//     const [msgs] = await pool.query("SELECT sender, content, created_at FROM messages WHERE conversation_id=? ORDER BY created_at ASC", [convId]);
//     res.json({ messages: msgs });
//   } catch (err) {
//     console.error(err); res.status(500).json({ error: "Server error" });
//   }
// }

// async function buildContext(userId, convId, latestUserMessage) {
//   const N = 8;
//   const [rows] = await pool.query("SELECT sender, content FROM messages WHERE conversation_id=? ORDER BY created_at DESC LIMIT ?", [convId, N]);
//   const recent = (rows || []).reverse();

//   const searchTerm = latestUserMessage.split(/\s+/).slice(0, 6).join(" ");
//   const [docs] = await pool.query("SELECT extracted_text FROM documents WHERE user_id=? AND extracted_text LIKE ? LIMIT 3", [userId, `%${searchTerm}%`]);

//   let systemPrompt = "You are a helpful assistant.";
//   if (docs && docs.length) {
//     const snippet = docs.map(d => (d.extracted_text||"").slice(0, 800)).join("\n---\n");
//     systemPrompt += ` Use these documents as reference:\n${snippet}`;
//   }

//   const messages = [{ role: "system", content: systemPrompt }];
//   for (const m of recent) messages.push({ role: m.sender === "user" ? "user" : "assistant", content: m.content });
//   messages.push({ role: "user", content: latestUserMessage });
//   return messages;
// }

// export async function postMessage(req, res) {
//   try {
//     const convId = Number(req.params.id);
//     const { content } = req.body;
//     const userId = req.user.id;

//     const last = userCooldowns.get(userId) || 0;
//     if (Date.now() - last < COOLDOWN_MS) return res.status(429).json({ reply: "You're sending messages too quickly." });
//     userCooldowns.set(userId, Date.now());

//     await pool.query("INSERT INTO messages (conversation_id, sender, content) VALUES (?,?,?)", [convId, "user", content]);

//     const context = await buildContext(userId, convId, content);

//     // Try offline Ollama first, fallback to OpenAI
//     let reply;
//     try {
//       reply = await callOllamaChat(context);
//     } catch (err) {
//       console.warn("Ollama failed, falling back to OpenAI:", err.message);
//       reply = await callOpenAIChat(context);
//     }

//     await pool.query("INSERT INTO messages (conversation_id, sender, content) VALUES (?,?,?)", [convId, "bot", reply]);

//     return res.json({ reply });
//   } catch (err) {
//     console.error("postMessage error:", err);
//     return res.status(500).json({ error: "Server error" });
//   }
// }

// /**
//  * SSE streaming endpoint. Client should open EventSource or fetch + read stream.
//  */
// export async function postMessageStream(req, res) {
//   try {
//     const convId = Number(req.params.id);
//     const { content } = req.body;
//     const userId = req.user.id;

//     const last = userCooldowns.get(userId) || 0;
//     if (Date.now() - last < COOLDOWN_MS) return res.status(429).json({ error: "Too many requests" });
//     userCooldowns.set(userId, Date.now());

//     await pool.query("INSERT INTO messages (conversation_id, sender, content) VALUES (?,?,?)", [convId, "user", content]);

//     const context = await buildContext(userId, convId, content);

//     // Try offline model first
//     let reply;
//     try {
//       reply = await callOllamaChat(context);
//     } catch (err) {
//       console.warn("Ollama error:", err.message);
//       reply = await callOpenAIChat(context);
//     }

//     // Save reply
//     await pool.query("INSERT INTO messages (conversation_id, sender, content) VALUES (?,?,?)", [convId, "bot", reply]);

//     // Stream (SSE-like simple text stream)
//     res.writeHead(200, {
//       "Content-Type": "text/event-stream; charset=utf-8",
//       "Cache-Control": "no-cache",
//       Connection: "keep-alive"
//     });

//     const chunkSize = 60;
//     for (let i = 0; i < reply.length; i += chunkSize) {
//       const chunk = reply.slice(i, i + chunkSize);
//       res.write(`data: ${chunk}\n\n`);
//       await new Promise((r) => setTimeout(r, 30));
//     }
//     res.write("event: end\ndata: \n\n");
//     res.end();
//   } catch (err) {
//     console.error("postMessageStream error:", err);
//     if (!res.headersSent) return res.status(500).json({ error: "Server error" });
//     res.write("event: end\ndata: Sorry, server error\n\n");
//     res.end();
//   }
// }

// export async function deleteConversation(req, res) {
//   try {
//     const convId = Number(req.params.id);
//     // Delete messages then conv (you may check user_id)
//     await pool.query("DELETE FROM messages WHERE conversation_id=?", [convId]);
//     await pool.query("DELETE FROM conversations WHERE id=? AND user_id=?", [convId, req.user.id]);
//     res.json({ ok: true });
//   } catch (err) {
//     console.error("deleteConversation error:", err);
//     res.status(500).json({ error: "Failed to delete" });
//   }
// }





import pool from "../config/db.js";
import { callAI } from "../config/ai.js";

// cooldown map
const userCooldowns = new Map();
const COOLDOWN_MS = 800;

export async function getConversations(req, res) {
  try {
    const userId = req.user.id;
    const [rows] = await pool.query(
      "SELECT id, title, created_at, updated_at FROM conversations WHERE user_id=? ORDER BY updated_at DESC LIMIT 50",
      [userId]);
    res.json({ conversations: rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
}

export async function createConversation(req, res) {
  try {
    const userId = req.user.id;
    const { title } = req.body;
    const [r] = await pool.query("INSERT INTO conversations (user_id,title) VALUES (?,?)", [userId, title || null]);
    res.json({ conversationId: r.insertId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
}

export async function getMessages(req, res) {
  try {
    const convId = Number(req.params.id);
    const [msgs] = await pool.query("SELECT sender, content, created_at FROM messages WHERE conversation_id=? ORDER BY created_at ASC", [convId]);
    res.json({ messages: msgs });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
}

async function buildContext(userId, convId, latestUserMessage) {
  const N = 8;
  const [rows] = await pool.query("SELECT sender,content FROM messages WHERE conversation_id=? ORDER BY created_at DESC LIMIT ?", [convId, N]);
  const recent = (rows || []).reverse();
  const searchTerm = latestUserMessage.split(/\s+/).slice(0,6).join(" ");
  let systemPrompt = "You are a helpful assistant.";

  try {
    const [docs] = await pool.query("SELECT extracted_text FROM documents WHERE user_id=? AND extracted_text LIKE ? LIMIT 3", [userId, `%${searchTerm}%`]);
    if (docs && docs.length > 0) {
      const snippet = docs.map(d => (d.extracted_text||"").slice(0,800)).join("\n---\n");
      systemPrompt += ` Use these documents as context:\n${snippet}`;
    }
  } catch (e) {
    console.warn("Doc search failed", e.message);
  }

  const messages = [{ role: "system", content: systemPrompt }];
  for (const m of recent) {
    messages.push({ role: m.sender === "user" ? "user" : "assistant", content: m.content });
  }
  messages.push({ role: "user", content: latestUserMessage });
  return messages;
}

export async function postMessage(req, res) {
  const userId = req.user.id;
  const convId = Number(req.params.id);
  const { content } = req.body;
  if (!content) return res.status(400).json({ error: "Missing content" });

  const last = userCooldowns.get(userId) || 0;
  if (Date.now() - last < COOLDOWN_MS) return res.status(429).json({ error: "Too many requests" });
  userCooldowns.set(userId, Date.now());

  try {
    await pool.query("INSERT INTO messages (conversation_id,sender,content) VALUES (?,?,?)", [convId, "user", content]);
    const messages = await buildContext(userId, convId, content);
    const aiReply = await callAI(messages);
    await pool.query("INSERT INTO messages (conversation_id,sender,content) VALUES (?,?,?)", [convId, "bot", aiReply]);
    res.json({ reply: aiReply });
  } catch (err) {
    console.error("postMessage error:", err);
    res.status(500).json({ error: "Server error" });
  }
}

export async function postMessageStream(req, res) {
  // streams a reply in chunks
  const userId = req.user.id;
  const convId = Number(req.params.id);
  const { content } = req.body;
  if (!content) return res.status(400).json({ error: "Missing content" });
  const last = userCooldowns.get(userId) || 0;
  if (Date.now() - last < COOLDOWN_MS) return res.status(429).json({ error: "Too many requests" });
  userCooldowns.set(userId, Date.now());

  try {
    await pool.query("INSERT INTO messages (conversation_id,sender,content) VALUES (?,?,?)", [convId, "user", content]);
    const messages = await buildContext(userId, convId, content);
    const aiReply = await callAI(messages);

    // save reply
    await pool.query("INSERT INTO messages (conversation_id,sender,content) VALUES (?,?,?)", [convId, "bot", aiReply]);

    // stream reply back to client
    res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-cache", Connection: "keep-alive" });

    const chunkSize = 40;
    for (let i=0;i<aiReply.length;i+=chunkSize) {
      res.write(aiReply.slice(i, i+chunkSize));
      await new Promise(r => setTimeout(r, 30));
    }
    res.end();
  } catch (err) {
    console.error("postMessageStream error:", err);
    if (!res.headersSent) return res.status(500).json({ error: "Server error" });
    res.write("\n[Error]");
    res.end();
  }
}

export async function deleteConversation(req, res) {
  try {
    const convId = Number(req.params.id);
    await pool.query("DELETE FROM messages WHERE conversation_id=?", [convId]);
    await pool.query("DELETE FROM conversations WHERE id=? AND user_id=?", [convId, req.user.id]);
    res.json({ ok: true });
  } catch (err) {
    console.error("deleteConversation error:", err);
    res.status(500).json({ error: "Server error" });
  }
}
