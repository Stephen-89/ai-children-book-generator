import mongoose from "mongoose";

const CategorySchema = new mongoose.Schema({
  category: { type: String, required: true },
  selection: { type: String, required: true }
});

const SelectionSchema = new mongoose.Schema({
  mainCharacter: { type: String, required: true },
  setting: { type: String, required: true },
  emotion: { type: String, required: true },
  learningFocus: { type: String, required: true }
});

const CharacterSchema = new mongoose.Schema({
  name: { type: String, required: true },
  role: { type: String, required: true },
  species: { type: String, default: "human" },
  age: { type: String },
  sex: { type: String },
  personality: { type: String },
  appearance: { type: String },
  voiceStyle: { type: String }
});

const PageSchema = new mongoose.Schema({
  pageNumber: { type: Number, required: true },
  text: { type: String, required: true },
});

const BookChapterSchema = new mongoose.Schema({
  chapterNumber: { type: Number, required: true },
  title: { type: String, required: true },
  summary: { type: String },
  pages: { type: [PageSchema], required: true }
});

const ChildrensBookSchema = new mongoose.Schema({

  category: { type: [CategorySchema], required: true },
  selection: { type: [SelectionSchema], required: true },

  title: { type: String, required: true },
  subtitle: { type: String },

  description: { type: String },
  synopsis: { type: String },
  endingClose: { type: String },

  protagonist: { type: String },
  facialApperence: { type: String, default: "N/A" },
  bodypostureApperence: { type: String, default: "N/A" },

  language: { type: String, default: "en", required: false },

  ageRange: {
    min: { type: Number, required: true },
    max: { type: Number, required: true }
  },

  readingLevel: { type: String, required: true },

  // --- Structure ---
  totalPages: { type: Number, required: true },
  chapters: { type: [BookChapterSchema], required: true },

  // --- Characters ---
  characters: { type: [CharacterSchema], default: [] },

  // --- Themes & Learning ---
  themes: { type: [String], default: [] },        // friendship, courage, kindness
  moralLesson: { type: String },

  pdfPath: { type: String, default: "N/A" },
  wordPath: { type: String, default: "N/A" },
  epubPath: { type: String, default: "N/A" },

  trimSize: { type: String, default: "8x8" },

  comment: { type: String, default: "" },
  caption: { type: String, default: "" },

  wordCount: { type: Number, default: 0 },

  createdAt: { type: Date, default: Date.now }
  
});

export default mongoose.model("ChildrensBook", ChildrensBookSchema);
