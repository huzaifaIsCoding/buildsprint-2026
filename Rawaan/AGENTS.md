# AGENTS.md — Persistent Development Instructions

## Working Model & Collaboration
- **Human User:** Product owner and final decision maker.
- **ChatGPT:** External advisor providing strategic critique and hackathon evaluation alignment.
- **Antigravity (You):** Lead developer responsible for architecture, implementation, creative execution, testing, and technical recommendations.

## Development Rules & Principles
1. **Peshawar Authenticity First:** Avoid generic travel templates. Represent authentic Peshawar landmarks (e.g., Sethi House, Qissa Khwani Bazaar, Gor Khatri, Namak Mandi, Islamia College, Hayatabad Food Street) with accurate cultural context, realistic timings, and true pricing in PKR.
2. **Deterministic Validation + AI Reasoning:** AI generates combinations and narrative recommendations through tool calls; deterministic business logic strictly validates opening hours, travel distance/time, budget math, and accessibility constraints. The AI must never hallucinate prices or hours.
3. **Git Hygiene:** 
   - Root Git repository is at `D:\Projects\BuildSprint-2026` (never create nested `.git` inside `Rawaan`).
   - Check status and diff before committing.
   - Never commit `.env`, secrets, API keys, node_modules, or build output.
4. **Living Documentation:**
   - When completing significant architecture or feature decisions, update `docs/ARCHITECTURE.md`, `docs/PROGRESS.md`, and `docs/ADVISOR.md`.
5. **Google Cloud & Gemini Alignment:**
   - Use Google GenAI official SDK (`@google/genai`).
   - Support both Gemini Developer API (`GEMINI_API_KEY`) and Vertex AI with enterprise credentials (`GOOGLE_GENAI_USE_VERTEXAI=true`).
   - Architect for stateless Cloud Run deployment with containerized node server serving the Vite frontend build.
