// helpers/generateWord.js
import fs from "fs";
import path from "path";
import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  AlignmentType,
} from "docx";

export async function generateWordDocument(storyContent) {
  const doc = new Document({
    sections: [
      {
        properties: {},
        children: [
          new Paragraph({
            text: storyContent.title,
            heading: HeadingLevel.TITLE,
            alignment: AlignmentType.CENTER,
          }),

          new Paragraph({
            text: `by Funyuns Bunyuns`,
            alignment: AlignmentType.CENTER,
          }),

          new Paragraph({ text: "" }),

          new Paragraph({
            text: storyContent.synopsis,
            spacing: { after: 400 },
          }),

          ...storyContent.chapters.flatMap((chapter) => [
            new Paragraph({
              text: `Chapter ${chapter.chapterNumber}`,
              heading: HeadingLevel.HEADING_1,
              spacing: { before: 600 },
            }),

            new Paragraph({
              text: chapter.title,
              heading: HeadingLevel.HEADING_2,
            }),

            ...chapter.pages.map(
              (page) =>
                new Paragraph({
                  children: [new TextRun({ text: page.text, size: 24 })],
                  spacing: { after: 300 },
                })
            ),
          ]),
        ],
      },
    ],
  });

  const buffer = await Packer.toBuffer(doc);

  const outputPath = path.resolve(
    "generated_word",
    `${storyContent.title.replace(/[^a-z0-9 ]/gi, "")}.docx`
  );

  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, buffer);

  return outputPath;
}
