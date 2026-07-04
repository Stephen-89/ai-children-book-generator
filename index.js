// Load environment variables from .env file
import 'dotenv/config';

import express from 'express';
import mongoose from 'mongoose';
import path from 'path';
import contentRoutesScripts from './routes/contentRoutesScripts.js';
import contentRoutesPdfChildrensBook from './routes/contentRoutesPdfChildrensBook.js';

import cors from "cors";
import { Server } from "socket.io";

// ------------------------
// Configuration
// ------------------------
const PORT = process.env.PORT || 5000;

// Initialize Express app
const app = express();

// Enable CORS so Angular frontend can access backend
app.use(cors({
  origin: 'http://localhost:4200', // frontend URL
  credentials: true                // allow cookies/auth headers
}));

// Parse incoming JSON requests
app.use(express.json());

// Serve static files (e.g., images, backgrounds) from /assets
app.use('/assets', express.static(path.join(process.cwd(), 'assets')));

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

app.use('/api/content', contentRoutesScripts);
app.use('/api/content', contentRoutesPdfChildrensBook);

const server = app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
const io = new Server(server, { 
  cors: { origin: "http://localhost:4200" } 
});
