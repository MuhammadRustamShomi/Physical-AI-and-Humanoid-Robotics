---
title: Physical AI Textbook API
emoji: 🤖
colorFrom: indigo
colorTo: blue
sdk: docker
app_port: 8080
pinned: false
---

# Physical AI Textbook – Chatbot backend (FastAPI + RAG)

This folder is the backend for the chatbot on the Physical AI & Humanoid Robotics
textbook. The YAML header above lets you upload this folder **as it is** to a
Hugging Face **Docker Space** (free CPU tier).

## Deploy on Hugging Face Spaces

1. On huggingface.co: **New Space** → SDK **Docker** → template **Blank** → hardware **CPU basic (free)**.
2. Upload the contents of this `backend/` folder to the Space (web upload, or `git push` to the Space repo).
   Do **not** upload `.env`.
3. In the Space: **Settings → Variables and secrets**, add these as **Secrets**
   (names from `.env.example`, values from your own `.env`):

   | Name | Needed |
   | --- | --- |
   | `OPENROUTER_API_KEY` | yes (chat answers) |
   | `OPENROUTER_MODEL` | optional (default `meta-llama/llama-3.1-8b-instruct:free`) |
   | `COHERE_API_KEY` | yes (embeddings for search) |
   | `QDRANT_URL`, `QDRANT_API_KEY` | yes (textbook chunks) |
   | `NEON_DATABASE_URL` | yes on this branch (sign-in, personalize, translate) |
   | `JWT_SECRET` | yes (sign-in; a long random string) |
   | `ENVIRONMENT` | `production` |
   | `FRONTEND_URL` | `https://physical-ai-and-humanoid-robotics-lilac.vercel.app` |

4. Wait for the build, then open `https://<your-user>-<space-name>.hf.space/api/v1/health`.
5. In **Vercel → Project → Settings → Environment Variables** add
   `CHATBOT_API_URL` = `https://<your-user>-<space-name>.hf.space` (no trailing slash),
   then **Redeploy** the site.

## Textbook content in Qdrant

The chatbot answers from the collection `textbook_chunks`. If your Qdrant cluster
is new (free clusters are removed after a long period without use), load the
chapters again from your PC:

```bash
cd backend
pip install -r requirements.txt pyyaml
python scripts/embed_content.py --content-dir ../frontend/docs
```

## Run locally

```bash
cd backend
pip install -r requirements.txt
cp .env.example .env        # then fill in your keys
uvicorn main:app --reload --port 8000
```

On Windows use `copy .env.example .env`.

Note: a free Space goes to sleep after about 48 hours without visits; the first
question after that takes up to a minute while it wakes up.
