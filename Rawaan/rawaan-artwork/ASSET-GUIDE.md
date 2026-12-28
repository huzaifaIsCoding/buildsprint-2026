# Rawaan — Peshawar in Motion | Homepage artwork kit

This kit contains eight original AI-generated branding illustrations, plus the design reference. Use it to implement the approved homepage direction, not as a replacement for the functioning React application.

## Setup

1. Extract the ZIP into a temporary folder.
2. Copy the four folders `hero/`, `categories/`, `decorations/` and `footer/` into `Rawaan/client/public/assets/rawaan/`. Keep `references/` and this guide in design documentation rather than the public bundle.
3. Preserve the original PNGs as source assets. For production, create appropriately resized transparent WebP versions, verify alpha and visual quality against white, and reference the optimized files.
4. Do not replace existing authenticated place photographs with these illustrations.

## Asset placement

| File (relative to kit) | Original pixels | Intended use |
|---|---:|---|
| hero/peshawar-hero-collage.png | 1402 × 1122 | Main hero, right column |
| categories/food.png | 1254 × 1254 | Food category |
| categories/heritage.png | 1254 × 1254 | Heritage category |
| categories/outdoors.png | 1254 × 1254 | Outdoors category |
| categories/family.png | 1254 × 1254 | Family category |
| decorations/truck-art-ribbon.png | 2172 × 724 | Optional sweeping ornament below hero |
| decorations/cultural-floral-cta.png | 1774 × 887 | Bottom-right of final CTA |
| footer/khyber-skyline.png | 2172 × 724 | Subtle monochrome footer decoration |
| references/homepage-mockup.png | 877 × 1794 | Full homepage design reference, not a webpage background |

## Art direction

- Luminous white or near-white canvas (#FAFAFA), ink #111827, action blue #1A73E8, accent red #EA4335, yellow #FBBC04, green #0F9D58.
- Use the existing Plus Jakarta Sans and suitable Urdu font. Clear typography, ample whitespace, one clear primary action.
- The artwork is the cultural expression. Avoid competing loud backgrounds, generic glass cards, heavy gradients, or decorative clutter.

## Responsive integration

- Hero: two columns on desktop, imagery approximately 45–52% of available width. Use `object-fit: contain` and preserve the native ratio; never clip the cutout. Provide breathing room between artwork and text. On mobile, place artwork after headline and primary action, around full available width, preserving the natural ratio.
- Category images: four equal interactive choices on desktop; 2 × 2 on smaller screens. Use consistent visual heights (roughly 170–220px desktop) with containment. Include a short visible label and keyboard-accessible focus state. Each choice must prefill an appropriate existing planner preference; do not leave all four navigating identically without state. Map Family to a compatible family-oriented preset rather than inventing a backend interest.
- Decorative ribbon: anchor near the hero's bottom-left, typically 25–40% width. Source contains generous transparent vertical padding; use a shallow layout wrapper if desired, but preserve visible motif. Omit on narrow layouts if visually distracting. It must not overlap buttons.
- Floral CTA: anchor to the bottom-right, place behind/away from text. Reduce or hide on small screens if it competes with the primary action.
- Skyline: approximately 220–380px wide on desktop, understated on a light footer. Source already uses a soft grayscale treatment.
- Decorative images should have empty alt text and not intercept clicks. Category buttons must have accessible labels; the hero may use concise alt text, e.g. “Artistic collage inspired by Peshawar's heritage and tea culture.”

## Homepage flow

1. Simple header: Explore, Plan a day, My journey (provide functional access to results through the plan/journey flow), and primary Plan my day action.
2. Hero: “Discover Peshawar. Make it your day.” Short sentence and two actions. No itinerary dashboard or badge clutter.
3. Four mood categories.
4. Places worth discovering: actual, location-specific, licensed photographs from verified sources. Link each place to its details. Do not reuse a different landmark photo as if it were the depicted place.
5. Short interactive example of adaptive replanning: Sunny day / Rainy day. Clearly label it as illustrative, not live weather or a verified route. Preserve completed stops; demonstrate a change proposal that requires approval in the actual journey.
6. Final CTA and compact footer with essential attribution.

## Motion and quality gates

Use restrained opacity/translate entry transitions, subtle hover lifts on category actions, and a brief timeline-change transition. Respect prefers-reduced-motion and avoid persistent motion or parallax that obstructs reading. Load the hero promptly; lazy-load below-fold imagery. Avoid CLS using explicit image dimensions/aspect ratios. Test 1440px desktop, tablet, 390px mobile, keyboard navigation, and all CTA state transfers.

## Provenance and limitations

All eight artwork PNGs are AI-generated visual interpretations produced specifically for this project. They do not constitute documentary photographs of actual locations, real people, or verified conditions. Use them for branding, mood selections and decoration only. Maintain separate source/license records for authentic place photos.

The source PNGs have genuine RGBA transparency. Some generated paper-cut edges have minor color fringing and a few compositions extend close to the image boundary; use containment and whitespace to preserve them. No photo accuracy, typography embedded in the artwork, or exact visual parity with the reference mockup is guaranteed. The mockup is RGB and contains illustrative place imagery; it is provided only for visual guidance.
