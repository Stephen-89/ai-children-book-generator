import express from "express";
import dotenv from "dotenv";

import ChildrensBook from "../models/ChildrensBook.js";
import { generatePdfForSingleStory } from "../helpers/pdfGenerator.js";

dotenv.config();
const router = express.Router();

// ----------------- ROUTER -----------------
router.post("/generate-pdf-childrens-book/:id", async (req, res) => {

  console.time("GENERATE_PDF");

  try {
    
    const { format = "print", regenerate = false } = req.body;

    if (req.params.id === "all") {

      const stories = await ChildrensBook.find();
      const generationPromises = stories.map(story =>
        generatePdfForSingleStory(story._id, { format, regenerate })
          .catch(err => ({ storyId: story._id, error: err.message }))
      );

      const results = await Promise.all(generationPromises);
      const successes = results.filter(r => !r.error);
      const failures = results.filter(r => r.error);

      console.timeEnd("GENERATE_PDF");
      return res.json({
        success: true,
        message: `Processed ${stories.length} stories.`,
        successes: successes.length,
        failures: failures.length,
        details: results
      });

    }

    const result = await generatePdfForSingleStory(req.params.id, {
      format,
      regenerate
    });

    console.timeEnd("GENERATE_PDF");
    res.json({ success: true, ...result });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }

});

export default router;