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
6. **Token-Efficient Development Workflow (RTK & CocoIndex Code):**
   - **Command Output Compression (RTK):** Prefix git, test, and development commands with `rtk` (e.g., `rtk git status`, `rtk git diff`, `rtk git log`, `rtk git grep`, `rtk npm test`, `rtk tsc`). RTK condenses command output to save context window tokens while retaining critical signals. Use `rtk bypass <cmd>` only if raw uncompressed output is strictly required.
   - **Targeted Semantic Code Retrieval (CocoIndex Code):** Before dumping or reading entire files, use CocoIndex semantic search (`& "C:\Users\HUZAYFA\.cocoindex\venv\Scripts\ccc.exe" search "<query>" --limit 3` or the `cocoindex-code` MCP server) to locate exact function definitions, types, and logic blocks. Only read full files or specific line ranges when editing or verifying complete context.
   - **Local Embeddings Only:** CocoIndex Code runs on a free local model (`Snowflake/snowflake-arctic-embed-xs`) via sentence-transformers. Do not configure paid external embedding APIs or cloud dependencies.
