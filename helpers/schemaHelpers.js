import fs from "fs";
import dotenv from "dotenv";

import ChildrensBook from "../models/ChildrensBook.js";

export async function createChildrensBookContent(data) {

  let WORD_COUNT = 0;

  const n = data.childrensBook || data.normalized || data;

  const chapters = Array.isArray(n.chapters)
    ? n.chapters.map((chapter) => ({
        chapterNumber: chapter.chapterNumber,
        title: chapter.title || "",
        summary: chapter.summary || "",
        pages: Array.isArray(chapter.pages)
          ? chapter.pages.map((page) => ({
              pageNumber: page.pageNumber,
              text: page.text || ""
            }))
          : [],
      }))
    : [];

  const characters = Array.isArray(n.characters)
    ? n.characters.map((c) => ({
        name: c.name || "",
        role: c.role || "protagonist",
        species: c.species || "human",
        age: c.age || "",
        sex: c.sex || "",
        personality: c.personality || "",
        appearance: c.appearance || "",
        voiceStyle: c.voiceStyle || "",
      }))
    : [];

  const content = new ChildrensBook({

    category: n.category || "",
    selection: n.selection || "",

    title: n.title || "",
    subtitle: n.subtitle || "",

    description: n.description || "",
    synopsis: n.synopsis || "",

    endingClose: n.endingClose || "",

    protagonist: n.protagonist || "",
    facialApperence: n.facialApperence || "N/A",
    bodypostureApperence: n.bodypostureApperence || "N/A",

    language: n.language || "en",
    
    ageRange: {
      min: n.ageRange?.min ?? 3,
      max: n.ageRange?.max ?? 6,
    },

    readingLevel: n.readingLevel || "early-reader",

    // --- Structure ---
    totalPages: n.totalPages || chapters.reduce(
      (sum, ch) => sum + (ch.pages?.length || 0),
      0
    ),

    chapters,

    // --- Characters ---
    characters,

    // --- Themes & Learning ---
    themes: Array.isArray(n.themes) ? n.themes : [],
    moralLesson: n.moralLesson || "",

    trimSize: n.trimSize || "8x8",

    comment: n.comment || "",
    caption: n.caption || "",


  });

  // Calculate total word count
  WORD_COUNT += countWords(content.description);
  WORD_COUNT += countWords(content.synopsis);
  WORD_COUNT += countWords(content.endingClose);

  content.chapters.forEach(chapter => {
    WORD_COUNT += countWords(chapter.summary);
    chapter.pages.forEach(page => {
      WORD_COUNT += countWords(page.text);
    });
  });
  content.wordCount = WORD_COUNT;

  await content.save();
  return content;

}

function countWords(text) {
  if (!text) return 0;
  return text
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .length;
}


export function normalizeChildrensBook(responseData, type) {

  return {

    category: responseData?.category || "",
    selection: responseData?.selection || "",

    title: responseData?.title || "",
    subtitle: responseData?.subtitle || "",

    description: responseData?.description || "",
    synopsis: responseData?.synopsis || "",

    endingClose: responseData?.endingClose || "",

    protagonist: responseData?.protagonist || "",
    facialApperence: responseData?.facialApperence || "N/A",
    bodypostureApperence: responseData?.bodypostureApperence || "N/A",
    
    ageRange: responseData?.ageRange || { min: 3, max: 6 },
    readingLevel: responseData?.readingLevel || "early-reader",

    totalPages: responseData?.totalPages || 0,

    chapters: Array.isArray(responseData?.chapters)
      ? responseData.chapters.map((chapter) => ({
          chapterNumber: chapter.chapterNumber,
          title: chapter.title || "",
          summary: chapter.summary || "",
          pages: Array.isArray(chapter.pages)
            ? chapter.pages.map((page) => ({
                pageNumber: page.pageNumber,
                text: page.text || ""
              }))
            : [],
        }))
      : [],

    characters: Array.isArray(responseData?.characters)
      ? responseData.characters
      : [],

    themes: responseData?.themes || [],
    moralLesson: responseData?.moralLesson || "",

    comment: responseData?.comment || "",
    caption: responseData?.caption || "",

    createdAt: new Date(),

  };

}