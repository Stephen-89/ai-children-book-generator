// contentRoutesScripts.js
import express from "express";
import path from "path";
import fs from "fs";
import dotenv from "dotenv";

import { generateChildrensBookScript } from "../services/apiService.js";
import { createChildrensBookContent } from "../helpers/schemaHelpers.js";

dotenv.config();

const router = express.Router();

const generateRouteHandlerChildrensBook =
  (generateFn) => async (req, res) => {
    try {
      const data = await generateFn();
      const content = await createChildrensBookContent(data);
      res.json({ success: true, content });
    } catch (err) {
      console.error(`❌ Error generating Childrens Book:`, err);
      res.status(500).json({ success: false, error: err.message });
    }
};

router.post("/generate-script-childrens-book", generateRouteHandlerChildrensBook(generateChildrensBookScript));

export default router;
