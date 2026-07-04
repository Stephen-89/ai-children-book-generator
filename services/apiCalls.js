import "dotenv/config";
import { Agent, fetch } from "undici";
import { GoogleGenAI } from "@google/genai";
import { generateChildrensBookPrompt } from "../assets/prompts/promptChildrensBook.js";

const gemini = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
const gemini2 = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY_2 });
const gemini3 = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY_3 });

const MODELS_TO_TRY = [
  "models/gemini-2.5-flash",
  "models/gemini-2.5-flash-lite",
  "models/gemini-2.0-flash",
  "models/gemini-2.0-flash-lite"
];

export async function callGeminiContent(data) {
  console.log("Generating story with Google Gemini...");
  const prompt = generateChildrensBookPrompt(data);  
  try {
    const { raw } = await generateWithModelFallback(prompt, MODELS_TO_TRY, 1);
    const cleaned = raw.replace(/```json|```/g, "").trim();
    return JSON.parse(cleaned);
  } catch (err) {
    console.warn("⚠️ Gemini failed:", err?.message);
    return null;
  }
}

export async function generateWithModelFallback(prompt, modelList, retriesPerModel = 1) {
  let lastError = null;
  const clients = [gemini, gemini2, gemini3];
  for (const client of clients) {
    console.log(`Trying client: ${client === gemini ? "gemini" : client === gemini2 ? "gemini2" : "gemini3"}`);
    for (const model of modelList) {
      for (let attempt = 0; attempt <= retriesPerModel; attempt++) {
        try {
          const res = await client.models.generateContent({
            model,
            contents: [{ role: "user", parts: [{ text: prompt }] }],
            temperature: 0.45,
            maxOutputTokens: 700
          });
          const raw = res.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
          if (!raw) throw new Error("No text in response");
          console.log(`Success with model ${model} on client ${client === gemini ? "gemini" : client === gemini2 ? "gemini2" : "gemini3"}`);
          return { raw, model, client: client === gemini ? "gemini" : client === gemini2 ? "gemini2" : "gemini3" };
        } catch (err) {
          lastError = err;
          const errorMessage = err?.error?.message || err?.message || "Unknown Gemini error";
          const msgLower = errorMessage.toLowerCase();
          if (msgLower.includes("quota") || msgLower.includes("limit") || msgLower.includes("rate")) {
            console.log(`Quota hit on model ${model}, switching to next model/client...`);
            break;
          }
        }
      }
    }
  }
  throw lastError;
}