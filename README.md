# Prescreener ☕️🔸

Prescreener is an AI-powered technical pre-screening interview platform. It automates initial candidate screening via conversational voice agents, transcribe-and-rate pipelines, and visual analytics dashboards. 

The application is styled with a custom dark-theme **Espresso & Amber** design system.

---

## 🚀 Key Features

* **Split-Screen Registration:** Modern full-screen candidate entry form with customized dropdown select interfaces.
* **Conversational AI Interviews:** Real-time speech streaming using the Vapi Web SDK and visual feedback indicators.
* **Automated AI Grading:** Fast evaluations powered by Groq's LLM API (`llama-3.1-8b-instant`) that rate responses on technical depth, completeness, and accuracy (0-3 scale).
* **HR Dashboard:** Clean bento-grid data view, real-time candidate search/filtering, status tracker, and scorecards.
* **Embedded SQLite Database:** Lightweight, zero-setup file-based database (`prescreener.db`) that auto-initializes on startup.

---

## 🛠 Tech Stack

* **Frontend:** React, Vite, Tailwind CSS, Vapi-AI Web SDK
* **Backend:** FastAPI (Python), SQLAlchemy ORM, Uvicorn, Groq API Client
* **Database:** SQLite (embedded)

---

## ⚙️ Environment Configuration

### 1. Frontend (`sd-frontend/.env`)
Create a `.env` file inside the `sd-frontend/` directory:
```env
VITE_BACKEND_URL=http://localhost:8000
VITE_VAPI_ASSISTANT_ID=your_vapi_assistant_id
VITE_VAPI_PUBLIC_KEY=your_vapi_public_key
```

### 2. Backend (`sd-backend/fastapi-backend/.env`)
Create a `.env` file inside the `sd-backend/fastapi-backend/` directory:
```env
VAPI_API_KEY=your_vapi_public_key
VAPI_ASSISTANT_ID=your_vapi_assistant_id
GEMINI_API_KEY=your_gemini_api_key
GROQ_API_KEY=your_groq_api_key
```

---

## 🏃 Run Locally

### 1. Run the Backend
1. Navigate to the backend folder:
   ```bash
   cd sd-backend/fastapi-backend
   ```
2. Install dependencies:
   ```bash
   uv sync
   ```
3. Start the FastAPI development server:
   ```bash
   uv run uvicorn app.main:app --reload
   ```
   *The database `prescreener.db` will be created automatically.*

### 2. Expose Port for Webhooks
Since Vapi requires a public URL to send the call webhook transcripts, start your ngrok tunnel:
```bash
ngrok http 8000 --domain=your-reserved-subdomain.ngrok-free.dev
```
*Note: Make sure your Assistant's **Server URL** on the Vapi dashboard points to `https://your-reserved-subdomain.ngrok-free.dev/api/interviews/webhook`.*

### 3. Run the Frontend
1. Navigate to the frontend folder:
   ```bash
   cd sd-frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite dev server:
   ```bash
   npm run dev
   ```
4. Access the web app at `http://localhost:5173`.

---

## 📁 Repository Structure
```
├── sd-backend/             # FastAPI backend
│   └── fastapi-backend/
│       ├── app/
│       │   ├── database.py # SQLite connection engine
│       │   ├── main.py     # API entry point & CORS
│       │   ├── models.py   # SQLAlchemy model schemas
│       │   ├── routers/    # API endpoints
│       │   └── services/   # AI transcript parsing & grading
│       └── prescreener.db  # Generated SQLite DB file
│
└── sd-frontend/            # Vite + React frontend
    ├── src/
    │   ├── pages/          # Landing, Interview, Dashboard, Detail pages
    │   ├── services/       # Axios API utilities
    │   └── index.css       # Custom theme rules & overrides
    └── package.json
```

---

*Developed by Sanjana Jaiswal.*
