# AI Task Evaluator

A small AI-powered SaaS-style app that:

- Lets users sign up / log in (Supabase Auth)
- Submit coding tasks + solutions
- Uses an AI (OpenAI via Supabase Edge Function) to evaluate the solution
- Shows score, strengths, improvements
- Allows "Pay to unlock full report" (demo)
- Lists past evaluations

## Tech Stack

- Frontend: Vite + React + Bootstrap
- Backend: Supabase (Auth, DB, Edge Functions)
- AI: OpenAI Chat Completions
- Deployment: Vercel (frontend) + Supabase (backend)

## Setup

```bash
npm install
npm install @supabase/supabase-js axios bootstrap react-router-dom
