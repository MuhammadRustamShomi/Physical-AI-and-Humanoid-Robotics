---
id: 007
title: Fix chatbot backend URL for deployment
stage: green
date: 2026-12-13
surface: agent
model: claude-opus-5-5
feature: 001-textbook-platform
branch: master (also 001-textbook-platform)
user: MuhammadRustamShomi
command: none
labels: ["chatbot", "deployment", "cors", "huggingface"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
 - frontend/docusaurus.config.js
 - frontend/src/utils/apiBase.js
 - frontend/src/components/ChatBot/index.js
 - frontend/src/hooks/useChat.js
 - frontend/src/contexts/AuthContext.js (master)
 - frontend/src/components/ChapterToolbar/index.js (master)
 - backend/main.py
 - backend/README.md
tests:
 - npm run build with CHATBOT_API_URL set (passes; URL in bundle, trailing slash removed)
 - backend import + /api/v1/health + CORS preflight with comma-separated FRONTEND_URL (passes)
---

## Prompt

ok rectify this

https://github.com/MuhammadRustamShomi/Physical-AI-and-Humanoid-Robotics

resume your work again

## Response snapshot

The deployed chatbot called http://localhost:8000 (hard-coded in ChatBot/index.js), so every visitor got
"Sorry, I encountered an error". The backend address is now read at build time from CHATBOT_API_URL
(docusaurus.config.js customFields, resolved in src/utils/apiBase.js). localhost is used only when the site
itself runs on localhost; a deployed site without the setting shows "The AI assistant is offline right now".
The backend accepts several comma-separated FRONTEND_URL origins for CORS, and backend/README.md carries the
Hugging Face Docker Space header plus deploy steps.
Vercel production builds from `master`, which also called localhost for sign-in and the chapter toolbar
(personalize, translate): on master all three read one setting (CHATBOT_API_URL; the older API_BASE_URL
is still accepted) and say "offline" when it is empty. The Space header uses port 8080 as master's main.py does.

## Outcome

- ✅ Impact: chatbot works on Vercel once the backend is hosted and CHATBOT_API_URL is set
- 🧪 Tests: frontend build and backend CORS/health checks pass
- 📁 Files: 4 changed, 2 added
- 🔁 Next prompts: deploy backend to a Hugging Face Space; set CHATBOT_API_URL in Vercel; redeploy
- 🧠 Reflection: never fall back to localhost in client code that ships to production

## Evaluation notes (flywheel)

- Failure modes observed: hard-coded dev URL shipped to production
- Graders run and results (PASS/FAIL): build PASS, CORS preflight PASS
- Prompt variant (if applicable): none
- Next experiment (smallest change to try): add a startup check that warns when CHATBOT_API_URL is empty in a Vercel build
