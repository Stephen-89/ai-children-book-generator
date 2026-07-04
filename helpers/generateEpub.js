import EPub from "epub-gen";
import fs from "fs";
import path from "path";

const EPUB_DIR = path.resolve("generated_epub");
if (!fs.existsSync(EPUB_DIR)) fs.mkdirSync(EPUB_DIR, { recursive: true });

export async function generateEpubReflow(book) {

  const safeTitle = book.title.replace(/[^a-zA-Z0-9 ]/g, "");
  const output = path.join(EPUB_DIR, `${safeTitle}.epub`);

  // Build chapters array for epub-gen
  const chapters = book.chapters.map(chapter => {
    let html = `<h2>${chapter.title}</h2>`;
    if (chapter.summary) {
      html += `<h4>${chapter.summary}</h4>`;
    }
    for (const page of chapter.pages) {
      if (page.text) {
        html += `<p>${page.text}</p>`;
      }
    }
    return {
      title: chapter.title,
      data: html
    };
  });

  const options = {
    title: book.title,
    author: book.author || "Funyuns Bunyuns",
    publisher: "Funyuns Bunyuns",
    cover: fileExists(book.coverPageImageEbook) ? book.coverPageImageEbook : undefined,
    lang: book.language || "en",
    css: `
      body { font-family: serif; line-height: 1.6; margin: 1em; }
      h2 { text-align: center; margin-top: 2em; }
      h4 { text-align: center; color: #666; }
      p { text-indent: 1.5em; margin: 1em 0; }
    `,
    content: chapters
  };

  await new EPub(options, output).promise;
  return output;
}

// Helper function
function fileExists(p) {
  return Boolean(p && fs.existsSync(p));
}