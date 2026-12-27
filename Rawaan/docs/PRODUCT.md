# Product Specification: Rawaan (رواں)

## 1. Product Vision & Mission
Rawaan is an intelligent local experience ecosystem tailored to the rich, living heritage and modern vibrancy of Peshawar, Pakistan. Built for GDG Peshawar BuildSprint 2026 (Category 4: Local Experiences), it connects local discovery, personalized itinerary generation, local vendors/offers, and adaptive on-the-ground replanning into one unified web application.

## 2. Target Personas
1. **The Extended Local Family:**
   - *Example:* Parents, two school-aged children, and an elderly grandparent with limited mobility.
   - *Needs:* Wheelchair/stroller accessibility, family seating, clean amenities, realistic PKR budget constraints (e.g. PKR 8,000 max), moderate pacing with minimal walking.
2. **University Students & Youth Groups:**
   - *Example:* 4 friends from UET or University of Peshawar seeking afternoon-to-night hangout spots.
   - *Needs:* Budget-friendly street food, chai cafes, photo-worthy cultural spots, active evening spots.
3. **Cultural Tourists & Heritage Visitors:**
   - *Example:* Visiting professionals or heritage enthusiasts arriving in Peshawar for 24-48 hours.
   - *Needs:* Deep cultural storytelling, guided path through the Walled City, authentic artisan workshops, Namak Mandi culinary heritage.

## 3. Core Feature Specifications

### Feature A: Curated Peshawar Local Discovery (Explore)
- Filter by Category: Heritage & Architecture, Legendary Food, Artisan Crafts, Nature & Parks, Evening Chai & Social.
- Tag-based filtering: Wheelchair Accessible, Family Friendly, Budget (< PKR 1,000/person), Cultural Immersion, Women-Friendly.
- Verified Local Perks: Off-peak discounts, free tea with specific meals, student concessions.

### Feature B: Personalized Itinerary Planning (Plan)
- Natural language query + structured input:
  - Total Budget (PKR)
  - Group Size & Composition (Adults, Children, Elderly)
  - Accessibility Requirements (Wheelchair, Minimal Steps, Shaded Areas)
  - Available Time Window (e.g. 10:00 AM - 6:00 PM)
  - Preferred Pace (Relaxed, Balanced, Fast-track)
- AI Generator with function calling (`generateItineraryPlan`) querying verified local database.
- Deterministic calculation of total estimated cost, travel transit between spots, and buffer timings.

### Feature C: Transparent Itinerary Comparison (Results)
- Dual-option presentation: "Cultural Immersion" vs. "Culinary & Contemporary".
- Side-by-side trade-off metrics: Total Cost, Walking vs. Driving time, Accessibility score, Cultural depth vs. Leisure score.
- User can tweak, substitute stops, or proceed with their chosen plan.

### Feature D: Active Journey & Dynamic Replanning (Active Journey)
- Step-by-step itinerary progression with live status (`completed`, `active`, `upcoming`).
- Live budget tracker: Log actual expenses vs. predicted budget.
- Disruption Simulation & Live Adaptive Replanning:
  - Triggers: Unexpected rain, venue early closure, traffic delay, fatigue.
  - Replanning Engine: Retains completed stops, takes remaining time and remaining budget, and prompts Gemini tool calling (`replanRemainingJourney`) to substitute valid nearby alternatives without exceeding constraints.
  - Requires user review and explicit approval before modifying the active itinerary.

## 4. Acceptance Criteria for Stage Gates
- **Plan Generation:** Returns valid, non-overlapping timelines with accurate Peshawar geographic sequences (e.g., Old City spots clustered together, Hayatabad clustered together).
- **Budget Integrity:** Sum of estimated stop costs + realistic local transport fares <= declared budget.
- **Accessibility Guarantee:** If wheelchair accessibility is checked, zero non-accessible venues with steep stairs are scheduled without flagged warnings.
- **Adaptive Replanning:** When disruption is triggered, remaining itinerary retains total budget ceiling and explains reasons for substitutions.
