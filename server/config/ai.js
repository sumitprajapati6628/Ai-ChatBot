// import axios from "axios";
// import dotenv from "dotenv";
// dotenv.config();

// const USE_LOCAL = process.env.USE_LOCAL_AI === "true";
// const LOCAL_URL = process.env.LOCAL_AI_URL || "http://127.0.0.1:11434";
// const LOCAL_MODEL = process.env.LOCAL_AI_MODEL || "tinyllama";
// const USE_OPENAI = process.env.USE_OPENAI === "true";
// const OPENAI_KEY = process.env.OPENAI_API_KEY;
// const OPENAI_MODEL = process.env.OPENAI_MODEL || "gpt-4o-mini";

// export async function callAI(messages) {
//   // messages: [{role, content}, ...]
//   if (USE_LOCAL) {
//     try {
//       // Ollama HTTP run endpoint: POST /api/v1/llama - implementation depends on local server
//       // We will call the /run endpoint style if available. This code attempts a common pattern.
//       const prompt = messages.map(m => `${m.role.toUpperCase()}: ${m.content}`).join("\n\n");
//       const res = await axios.post(`${LOCAL_URL}/run/${LOCAL_MODEL}`, {
//         prompt,
//         // optional params
//         max_tokens: 800
//       }, { timeout: 120000 });
//       // response shape differs by local server; try common fields
//       if (res.data?.result) return String(res.data.result);
//       if (res.data?.output) return String(res.data.output);
//       if (typeof res.data === "string") return res.data;
//       // fallback to stringify
//       return JSON.stringify(res.data);
//     } catch (err) {
//       console.error("Local AI error:", err.response?.data || err.message);
//       // fall back to OpenAI if allowed
//     }
//   }

//   if (USE_OPENAI && OPENAI_KEY) {
//     // simple fetch using OpenAI Chat Completions (use official openai package if desired)
//     try {
//       const payload = {
//         model: OPENAI_MODEL,
//         messages: messages.map(m => ({ role: m.role === "assistant" ? "assistant" : m.role, content: m.content }))
//       };
//       const res = await axios.post("https://api.openai.com/v1/chat/completions", payload, {
//         headers: { Authorization: `Bearer ${OPENAI_KEY}` },
//         timeout: 120000
//       });
//       const text = res.data?.choices?.[0]?.message?.content;
//       return text || JSON.stringify(res.data);
//     } catch (err) {
//       console.error("OpenAI error:", err.response?.data || err.message);
//       throw err;
//     }
//   }

//   throw new Error("No AI backend configured (set USE_LOCAL_AI or USE_OPENAI in .env)");
// }


import axios from "axios";
import dotenv from "dotenv";
dotenv.config();

const USE_LOCAL = process.env.USE_LOCAL_AI === "true";
const USE_OPENAI = process.env.USE_OPENAI === "true";

export async function callAI(messages) {
  if (USE_LOCAL) return callLocalAI(messages);
  if (USE_OPENAI) return callOpenAI(messages);

  throw new Error("No AI backend configured (set USE_LOCAL_AI or USE_OPENAI in .env)");
}

/* ------------------- LOCAL (OLLAMA) ------------------- */

async function callLocalAI(messages) {
  try {
    const prompt = messages.map(m => `${m.role}: ${m.content}`).join("\n");

    const res = await axios.post(
      "http://localhost:11434/api/generate",
      {
        model: process.env.LOCAL_MODEL || "tinyllama",
        prompt,
        stream: false
      },
      { timeout: 200000 }
    );

    return res.data.response || "No response from local AI";
  } catch (err) {
    console.error("Local AI error:", err.response?.data || err.message);
    return "Local AI engine failed. Check Ollama is running.";
  }
}

/* ------------------- OPENAI ------------------- */

async function callOpenAI(messages) {
  try {
    const res = await axios.post(
      "https://api.openai.com/v1/chat/completions",
      {
        model: "gpt-4o-mini",
        messages
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
          "Content-Type": "application/json",
        }
      }
    );

    return res.data.choices[0].message.content;
  } catch (err) {
    console.error("OpenAI error:", err.response?.data || err.message);
    return "OpenAI failed. Check your API key or plan.";
  }
}
