import dotenv from "dotenv";
import OpenAI from "openai";
dotenv.config();

const OPENAI_KEY = process.env.OPENAI_API_KEY || "";

let client = null;
if (OPENAI_KEY) {
  client = new OpenAI({ apiKey: OPENAI_KEY });
}


export async function callOpenAIChat(messages, model = process.env.OPENAI_MODEL || "gpt-4o-mini") {
  if (!client) {
    throw new Error("OpenAI key not configured");
  }
  const resp = await client.chat.completions.create({
    model,
    messages
  });
  // safe access
  return resp.choices?.[0]?.message?.content || "";
}
