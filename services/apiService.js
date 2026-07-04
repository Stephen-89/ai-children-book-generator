import { v4 as uuidv4 } from "uuid";
import "dotenv/config";

import { pickRandomChildrensBook } from "../helpers/helpers.js";
import { callGeminiContent } from "./apiCalls.js"
import { normalizeChildrensBook } from "../helpers/schemaHelpers.js";

export async function generateChildrensBookScript() {

  const id = uuidv4();

  try {

    const topicData = pickRandomChildrensBook();
    console.log("TOPIC:", topicData);

    const responseData = await callGeminiContent(topicData);
    if (!responseData) {
      throw new Error("AI content generation failed to return data.");
    }

    const childrensBook = normalizeChildrensBook(responseData);

    return {
      id,
      childrensBook,
      raw: responseData,
    };

  } finally {
    console.log("Script Generated");
  }
  
}