# AI Kids Book Generator Backend

An automated, high-performance content generation engine designed to transform simple topics into fully realized children's books. This application orchestrates complex AI workflows involving Large Language Models (LLMs), and programmatic generation of professional publishing formats (PDF, ePub, DOCX).

## 🚀 Key Features

### 1. AI Story Orchestration
- **Advanced Prompt Engineering:** Uses a dynamic and highly-detailed prompt (`promptChildrensBook.js`) that instructs the LLM to act as an award-winning author, ensuring high-quality, imaginative, and emotionally resonant story generation.
- **Structured Content Generation:** Leverages Google Gemini to build complete, structured children's book scripts in a single pass, including title, synopsis, character profiles, page-by-page text, and metadata.
- **Robust AI Integration:** Implements a resilient multi-model and multi-key fallback system (`apiCalls.js`) for the Gemini API. If one model or API key fails (e.g., due to rate limits), it automatically retries with the next available option, ensuring high availability.

### 2. Professional Publishing Exports
- **Print-Ready PDF:** Uses `PDFKit` to generate high-resolution (300 DPI) PDFs with custom typography, dynamic layouts, and proper pagination for various trim sizes (e.g., "8x8", "6x9").
- **Reflowable eBooks:** Automatically generates `.epub` files using `epub-gen`, perfect for distribution on digital readers like Kindle and Apple Books.
- **Editable Word Documents:** Exports the full story content to `.docx` using `docx`, allowing for easy manual editing and review.

### 3. Extensible Architecture
- **Schema-Driven:** A clear Mongoose schema (`ChildrensBook.js`) serves as the single source of truth for the book's structure, ensuring data consistency.
- **Modular Helpers:** Logic is cleanly separated into helpers for schema normalization (`schemaHelpers.js`), PDF generation (`contentRoutesPdfChildrensBook.js`), ePub creation (`generateEpubChildrensBook.js`), and more.
- **Batch Processing:** The PDF generation endpoint supports a special `:id` value of "all" to regenerate documents for every story in the database, ideal for large-scale updates.

## 🛠 Tech Stack

- **Runtime:** Node.js (Express)
- **Database:** MongoDB (Mongoose)
- **AI Integration:** Google Generative AI (Gemini)
- **Document Generation:** PDFKit, Sharp, epub-gen, docx

## 📋 Prerequisites

Before running the application, ensure you have the following installed and configured:

1.  **Node.js:** v20+ recommended.
2.  **MongoDB:** A running instance (local or Atlas).

## ⚙️ Environment Variables

Create a `.env` file in the root directory:

```env
# --- Core ---
PORT=5000
MONGO_URI=mongodb://localhost:27017/ai-kids-book

# --- Google Gemini API Keys ---
GEMINI_API_KEY=your_primary_google_gemini_key

# Optional: Add more keys for the fallback mechanism
GEMINI_API_KEY_2=your_secondary_gemini_key
GEMINI_API_KEY_3=your_tertiary_gemini_key
```

## 🚀 Installation & Usage

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd ai-children-book-generator
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the server:**
   ```bash
   npm start
   ```

## 🛤 API Endpoints (Core)

### Scripts
- `POST /api/content/generate-script-childrens-book`: Generates a new story JSON using Gemini.

### Media Generation
- `POST /api/content/generate-pdf-childrens-book/:id`: Generates high-res PDF and ePub files for a story.

## 📁 Project Structure

```text
├── helpers/             # Workflow builders and schema mapping
├── models/              # Mongoose schemas (ChildrensBook.js)
├── routes/              # Express routes (Audio, Image, Video, PDF)
├── services/            # External API calls (Gemini, etc.)
├── font/                # Font files for document generation
└── generated_pdf/       # Output for generated PDF, ePub, and DOCX files
```

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---
*Built with ❤️ for the next generation of storytellers.*
```