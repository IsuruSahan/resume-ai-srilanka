# ResumeAI Sri Lanka – Phase 1 (MVP)

A beginner-friendly React + Node.js project that generates **Resumes** and **Cover Letters** using the OpenAI API. 
This repo is intentionally simple so you can **learn, change, and add features** (later phases).

## Tech Stack
- Frontend: React + Vite + Bootstrap
- Backend: Node.js + Express
- AI: OpenAI API (Responses API)

## Quick Start

### 1) Prerequisites
- Install **Node.js LTS** (from nodejs.org)
- Create an OpenAI account and copy your **API key** (starts with `sk-...`)
- Install **Git**

### 2) Clone & Install
```bash
git clone <YOUR_REPO_URL> resume-ai-srilanka
cd resume-ai-srilanka

# Backend
cd backend
cp .env.example .env   # then edit .env and paste your API key
npm install
npm run dev            # starts backend at http://localhost:5000

# New terminal for frontend
cd ../frontend
npm install
npm run dev            # starts frontend at http://localhost:5173
```

### 3) Environment
Edit **backend/.env**:
```
OPENAI_API_KEY=sk-REPLACE_THIS
PORT=5000
CORS_ORIGIN=http://localhost:5173
```

### 4) How to Use (MVP)
1. Open the frontend in your browser.
2. Fill the 3-step form (Personal → Education/Skills → Experience).
3. Choose **Resume** or **Cover Letter** and click **Generate**.
4. Edit text if needed and **Download as .txt** (Phase 1).

---

## Project Structure
```
resume-ai-srilanka/
├── backend/
│   ├── .env.example
│   ├── package.json
│   └── src/
│       ├── server.js
│       ├── routes/
│       │   └── generate.js
│       └── services/
│           └── openai.js
├── frontend/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── main.jsx
│       ├── App.jsx
│       └── components/
│           ├── Wizard.jsx
│           └── Preview.jsx
├── LICENSE
└── .gitignore
```

---

## Git & Branching (Beginner-Friendly)
- `main` – always working code
- Create feature branches:
```bash
git checkout -b feat/mvp-form
# make changes
git add . && git commit -m "feat: MVP 3-step form"
git push -u origin feat/mvp-form
# open Pull Request on GitHub into main
```

## Common Customizations
- **Add a new field**: edit `frontend/src/components/Wizard.jsx` (state & inputs) and read it in backend `routes/generate.js`.
- **Change model**: `backend/src/services/openai.js` – update the `MODEL` constant.
- **Change prompt style**: edit `buildPrompt()` in `routes/generate.js`.

## License
MIT – free to use.
