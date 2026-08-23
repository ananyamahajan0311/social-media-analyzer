\# Social Media Analyzer



An AI-powered web application that analyzes social media content and provides platform-specific insights and AI-based optimization.



\## Features



\- Upload social media content as PDF, PNG, or JPG

\- OCR-based text extraction from images

\- PDF text extraction

\- Content analysis and engagement scoring

\- Platform-specific analysis for social media platforms

\- Sentiment and tone analysis

\- Content metrics such as:

&#x20; - Word count

&#x20; - Character count

&#x20; - Hashtags

&#x20; - Questions

&#x20; - CTA detection

&#x20; - Emoji count

\- Detailed score breakdown

\- AI-powered post improvement using Google Gemini

\- Platform-optimized rewritten content

\- Fallback recommendations when AI is unavailable

\- Clean React-based user interface



\## Tech Stack



\### Frontend

\- React

\- TypeScript

\- Vite

\- Tailwind CSS



\### Backend

\- Python

\- FastAPI

\- Uvicorn

\- PDFPlumber

\- Tesseract OCR



\### AI

\- Google Gemini API



\## Project Structure



```text

social-media-analyzer/

├── backend/

│   ├── services/

│   ├── main.py

│   ├── requirements.txt

│   └── .env

├── frontend/

│   ├── src/

│   ├── package.json

│   └── ...

├── test-data/

├── .gitignore

└── README.md

