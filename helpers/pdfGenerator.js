import fs from "fs";
import path from "path";
import PDFDocument from "pdfkit";
import ChildrensBook from "../models/ChildrensBook.js";
import { generateEpubReflow } from "./generateEpub.js";
import { generateWordDocument } from "./generateWord.js";

// ----------------- CONSTANTS -----------------
const PDF_DIR = path.resolve("generated_pdf");
if (!fs.existsSync(PDF_DIR)) fs.mkdirSync(PDF_DIR, { recursive: true });

const FONT = {
  author: path.resolve("font/LifeSavers-Regular.ttf"),
  authorBold: path.resolve("font/LifeSavers-Bold.ttf"),
  title: path.resolve("font/HennyPenny-Regular.ttf"),
  subtitle: path.resolve("font/HennyPenny-Regular.ttf"),
  body: path.resolve("font/Solway-Regular.ttf"),
  bodyLight: path.resolve("font/Solway-Light.ttf"),
  bodyBold: path.resolve("font/Solway-ExtraBold.ttf")
};

const LAYOUT = {
  margins: { page: 60 },
  fonts: {
    body: 14,
    toc: 18
  },
};

// ----------------- HELPERS -----------------

function drawCenteredText(doc, text, options = {}) {
    const {
      font = "Body",
      fontSize = 18,
      color = "gray",
      widthPadding = 120,
      split = false
    } = options;
  
    const pageWidth = doc.page.width;
    const pageHeight = doc.page.height;
    const textWidth = pageWidth - widthPadding;
  
    const formattedText = split ? text.split(".").map(s => s.trim()).filter(Boolean).join(".\n\n") : text;
  
    doc.font(font).fontSize(fontSize);
  
    const textHeight = doc.heightOfString(formattedText, {
      width: textWidth,
      align: "center"
    });
  
    const x = (pageWidth - textWidth) / 2;
    const y = (pageHeight - textHeight) / 2;
  
    doc
      .fillColor(color)
      .text(formattedText, x, y, {
        width: textWidth,
        align: "center"
      })
      .fillColor("black");
}

function addPageNumber(doc, pageNumber) {
  const bottomY = doc.page.height - doc.page.margins.bottom - 30;
  doc
    .font("Body")
    .fontSize(12)
    .fillColor("black")
    .text(String(pageNumber), 0, bottomY, { align: "center" });
}

function getTrimSizePoints(trimSize) {
  const clean = trimSize.replace(/\s/g, "");
  const [w, h] = clean.split("x").map(Number);
  if (!w || !h) throw new Error(`Invalid trimSize: ${trimSize}`);
  return { width: w * 72, height: h * 72 }; // points
}

export async function generatePdfForSingleStory(storyId, options = {}) {
  console.time(`GENERATE_PDF_${storyId}`);
  try {
    const { format = "print" } = options;

    const storyContent = await ChildrensBook.findById(storyId);
    if (!storyContent) throw new Error("Story not found");

    const trim = getTrimSizePoints(storyContent.trimSize || "8x8");

    const doc = new PDFDocument({ size: [trim.width, trim.height], autoFirstPage: false, bufferPages: true });
 
    const safeTitle = storyContent.title.replace(/[^a-zA-Z0-9 ]/g, "");
    const pdfPath = path.join(PDF_DIR, `${safeTitle}.pdf`);
    doc.pipe(fs.createWriteStream(pdfPath));

    // Register fonts
    Object.entries(FONT).forEach(([name, fontPath]) => {
        const fontName = name.charAt(0).toUpperCase() + name.slice(1);
        doc.registerFont(fontName, fontPath);
    });

    // ---------- ABOUT ----------
    doc.addPage({ margin: LAYOUT.margins.page });
    doc.font("Title").fontSize(24).text(storyContent.title, { align: "center" });
    doc.fontSize(18).text(storyContent.subtitle, { align: "center" });
    drawCenteredText(doc, storyContent.synopsis, { font: "Title", fontSize: 18, color: "black" });

    // ---------- COPYRIGHT ----------
    doc.addPage({ margin: LAYOUT.margins.page });
    const middleHeight = doc.page.height / 2;
    doc.font("Body").text(`Language: ${storyContent.language.toUpperCase()}`, { align: "center" });
    doc.text(`Age Range: ${storyContent.ageRange.min}-${storyContent.ageRange.max}`, { align: "center" });
    doc.text(`Reading Level: ${storyContent.readingLevel}`, { align: "center" });
    const bottomY = doc.page.height - doc.page.margins.bottom - 30;
    doc.fontSize(12).text(`© 2026 FUNYUNS BUNYUNS`, { y: bottomY - 15, align: "center" });
    doc.text("No part of this book may be reproduced without permission.", { y: bottomY, align: "center" });

    // ----------------- TABLE OF CONTENTS -----------------
    doc.addPage({ margin: LAYOUT.margins.page });
    doc.font("Title").fontSize(24).text("Table of Contents", { align: "center" }).moveDown(1);

    const tocEntries = storyContent.chapters
        .map((ch, i) => ({ title: `${i + 1}. ${ch.title}`, pageRef: null }))
        .filter(entry => entry.title);

    const tocStartY = doc.y;
    doc.moveDown(tocEntries.length * 1.5);

    // ---------- CHAPTERS ----------
    let logicalPageNumber = 1;
    storyContent.chapters.forEach((chapter, index) => {
      doc.addPage({ margin: LAYOUT.margins.page });
      if (tocEntries[index]) {
        tocEntries[index].pageRef = logicalPageNumber;
      }
      addPageNumber(doc, logicalPageNumber++);
      const chapterHeaderText = `Chapter ${index + 1}\n${chapter.title}\n\n${chapter.summary || ''}`;
      drawCenteredText(doc, chapterHeaderText, { font: "Title", fontSize: 24, color: "black" });

      chapter.pages.forEach(page => {
        doc.addPage({ margin: LAYOUT.margins.page });
        drawCenteredText(doc, page.text, { font: "Body", fontSize: 32, color: "black", split: true });
        addPageNumber(doc, logicalPageNumber++);
      });
    });

    // ---------- ENDING PAGE ----------
    doc.addPage({ margin: LAYOUT.margins.page });
    drawCenteredText(doc, storyContent.endingClose || "Fin", { font: "Title", fontSize: 24, color: "black" });

    // ---------- Fill in the Table of Contents ----------
    const tocPageNumber = 3;
    doc.switchToPage(tocPageNumber - 1);
    doc.y = tocStartY;

    tocEntries.forEach(entry => {
      if (entry.pageRef !== null) {
        doc.font("Body").fontSize(LAYOUT.fonts.toc)
          .text(entry.title, { continued: true, align: "left" })
          .text(String(entry.pageRef), { align: 'right' });
        doc.moveDown(0.5);
      }
    });

    // Finalize and save other formats
    const [epubPath, wordPath] = await Promise.all([
        generateEpubReflow(storyContent),
        generateWordDocument(storyContent)
    ]);

    storyContent.pdfPath = pdfPath;
    storyContent.epubPath = epubPath;
    storyContent.wordPath = wordPath;
    await storyContent.save();

    doc.end();

    console.timeEnd(`GENERATE_PDF_${storyId}`);
    return { storyId, pdfPath, epubPath, wordPath, generatedFormat: format };

  } catch (err) {
    console.error(`Error generating story ${storyId}:`, err);
    console.timeEnd(`GENERATE_PDF_${storyId}`);
    throw err;
  }
}