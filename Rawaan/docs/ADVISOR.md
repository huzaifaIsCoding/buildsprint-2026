# External Advisor Log (ChatGPT / Reviewer Alignment)

## Purpose of this Document
This file captures critical technical trade-offs, architecture decisions, review notes, and recommendations for our external advisor (ChatGPT) and product owner.

---

## Stage 1 Decisions & Trade-Offs

### 1. Monorepo vs. Independent Repositories
- **Decision:** Single repository with npm workspaces (`server/` and `client/`).
- **Rationale:** Hackathon deadlines require swift iteration. Having shared TypeScript interfaces across the Gemini planner tools and frontend views eliminates drift.
- **Production Packaging:** Express serves the compiled Vite assets in production under a single Google Cloud Run service, keeping deployment simple and cost-efficient.

### 2. AI Architecture: Gemini Function Calling vs. Raw Prompting
- **Decision:** Strict Gemini Function Calling (`@google/genai`) combined with a deterministic validation layer.
- **Rationale:** Free-form LLM generation frequently hallucinates non-existent venues, invalid opening hours, or unrealistic prices. In Rawaan:
  - Gemini acts as the intelligent curator (reasoning about vibe, pacing, family friendliness, and narrative).
  - Deterministic code enforces the budget ceiling (PKR), verifies operating hours, and calculates real distances.

### 3. UI/UX Aesthetic Direction
- **Decision:** Contemporary Editorial meets Peshawar Cultural Heritage.
- **Visual Pillars:**
  - Traditional elements: Gandhara terracotta and copper tones, Islamic geometric tessellations (Jali), Khyber slate textures, and Nastaliq-inspired typographic rhythm.
  - Modern elements: High-contrast typography, airy whitespace, tactile cards, responsive multi-device layouts.
  - Avoidance: No generic purple AI gradients, no cookie-cutter travel portals.

### 4. Questions & Recommendations for External Advisor
1. *Local Transit Modeling:* In Peshawar, local transit costs (Careem, Yango, rickshaws, BRT Zu Peshawar) are negligible for individuals but meaningful for groups of 5. Should we incorporate Zu Peshawar BRT station proximity as a perk in Stage 2?
2. *Replanning Triggers:* Current planned triggers are weather disruptions, venue closures, and budget overruns. Would you recommend including a "Crowd/Traffic Congestion" trigger for peak hours in Qissa Khwani?
