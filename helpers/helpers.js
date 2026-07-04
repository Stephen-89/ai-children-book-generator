import fs from "fs";
import path from "path";
import crypto from "crypto";

import { CHILDRENS_BOOK_TOPICS } from "../assets/topics/childrensBookTopics.js";

// ------------------------------------------------------
// UTILS
// ------------------------------------------------------
export function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function pickRandomChildrensBook() {
  const categories = Object.keys(CHILDRENS_BOOK_TOPICS.childrens_book_topics);
  const category = pickRandom(categories);
  const topic = CHILDRENS_BOOK_TOPICS.childrens_book_topics[category];
  const selection = pickRandom(topic);
  return { category, selection };
}
