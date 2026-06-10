import axios from "axios";
import dotenv from "dotenv";
dotenv.config();

const OLLAMA_URL = process.env.OLLAMA_URL || null; // e.g. http://localhost:11434
const OLLAMA_MODEL = process.env.OLLAMA_MODEL || "tinyllama";


export async function callOllamaChat(messages) {
  if (!OLLAMA_URL) throw new Error("Ollama not configured");
  // build prompt text from messages
  const prompt = messages.map(m => `${m.role === "user" ? "User" : m.role === "assistant" ? "Assistant" : "System"}: ${m.content}`).join("\n");
  const res = await axios.post(`${OLLAMA_URL}/api/models/${OLLAMA_MODEL}/completions`, {
    prompt,
    max_tokens: 512
  }, { timeout: 60000 });
  // Ollama returns `choices[0].content` or similar
  return res.data?.choices?.[0]?.content || "";
}
