```markdown
# Design System Document: The Botanical Intelligence Framework

## 1. Overview & Creative North Star
**Creative North Star: "The Digital Greenhouse"**

This design system is not a mere utility; it is a breathable, living environment. We are moving away from the "SaaS-dashboard" aesthetic toward a **High-End Editorial** experience. The goal is to blend the precision of smart technology with the organic unpredictability of nature.

To break the "template" look, designers must embrace **intentional asymmetry**. Hero sections should not be centered; instead, use off-grid image placements where high-quality macro photography of foliage "breaks" out of its containers. We evoke a fresh, airy atmosphere by treating whitespace not as "empty" space, but as "oxygen" for the content.

---

## 2. Colors: The Living Palette
The palette transitions from the deep, damp shadows of a forest floor to the bright, translucent green of a new leaf.

*   **Primary (`#002d1c`):** Our "Deep Forest." Used for high-impact text and grounding elements.
*   **Secondary (`#0e6c4a`):** "Lush Leaf." The primary action color, providing a vibrant, healthy contrast.
*   **Surface & Background (`#fbf9f5`):** "Soft Earth." A warm, off-white neutral that avoids the sterile feel of pure `#ffffff`.

### The "No-Line" Rule
**Explicit Instruction:** Designers are prohibited from using 1px solid borders to define sections. Boundaries must be established through:
1.  **Background Shifts:** Transitioning from `surface` to `surface-container-low`.
2.  **Negative Space:** Using expansive margins to imply groupings.
3.  **Tonal Transitions:** Subtle shifts in color temperature to guide the eye.

### Glass & Gradient Rule
To ensure the UI feels premium:
*   **Glassmorphism:** Use semi-transparent variants of `surface` with a `20px` to `40px` backdrop-blur for floating navigation or overlay cards.
*   **Organic Gradients:** CTAs should utilize a subtle linear gradient from `secondary` to `primary_container` at a 135-degree angle to provide "visual soul."

---

## 3. Typography: Editorial Authority
We pair the architectural strength of **Manrope** with the high-functioning clarity of **Inter**.

*   **Display (Manrope, 3.5rem - 2.25rem):** Set with tight letter-spacing (-0.02em). Use `display-lg` for evocative, short-form statements. This is our "Editorial Voice."
*   **Headlines (Manrope, 2rem - 1.5rem):** Used to categorize the botanical data. Always in `primary` or `on_surface`.
*   **Body (Inter, 1rem - 0.875rem):** High legibility for plant care instructions and technical specs. Ensure a line height of at least 1.6 for "airy" readability.
*   **Labels (Inter, 0.75rem):** All-caps with +0.05em tracking for metadata (e.g., "MOISTURE LEVEL," "SPECIES").

---

## 4. Elevation & Depth: Tonal Layering
We reject the standard drop-shadow. Depth in this system is "grown," not "dropped."

*   **The Layering Principle:** Stacking is the primary method of hierarchy. 
    *   *Base:* `surface`
    *   *Section:* `surface-container-low`
    *   *Card:* `surface-container-lowest` (This creates a soft, "lifted" effect without a shadow).
*   **Ambient Shadows:** If a floating element (like a modal) requires a shadow, use the `on-surface` color at 4% opacity with a `48px` blur and `12px` Y-offset. It should feel like a soft glow, not a dark edge.
*   **The Ghost Border:** For accessibility in forms, use `outline-variant` at 20% opacity. Never use 100% opaque lines.

---

## 5. Components

### Buttons & CTAs
*   **Primary:** `secondary` background with `on_secondary` text. `xl` (1.5rem) corner radius.
*   **Secondary:** `surface-container-high` background. No border.
*   **Interaction:** On hover, buttons should scale slightly (1.02x) and deepen in tonal saturation rather than just changing opacity.

### Navigation & Glass Header
The main navigation must use a `surface` background at 80% opacity with a `blur(12px)` effect. This allows the lush plant photography to bleed through as the user scrolls, maintaining the "Digital Greenhouse" feel.

### Cards & Data Displays
*   **Rule:** Forbid divider lines. Use `surface-container-highest` background for headers within cards, or simply increase the `body-md` spacing to `24px` between list items.
*   **Radius:** Cards use `xl` (1.5rem) to feel friendly and "tech-soft."

### Special Component: The "Growth Vital" Chip
*   **Visual:** A `secondary_container` pill with `on_secondary_container` text.
*   **Context:** Used for real-time plant status (e.g., "Optimal Sunlight," "Watering Required").

### Input Fields
*   **Style:** `surface-container-low` fill with a `sm` (0.25rem) radius for a slightly more "technical" feel compared to the ultra-round buttons.
*   **Active State:** Transitions to a `secondary` ghost border (20% opacity).

---

## 6. Do's and Don'ts

### Do:
*   **Use Asymmetry:** Place a large leaf image bleeding off the right edge while text sits on the left.
*   **Layer Surfaces:** Place `surface-container-highest` elements inside `surface-container-low` sections.
*   **Embrace Whitespace:** If you think a section has enough padding, add 24px more.

### Don't:
*   **No Hard Outlines:** Never use a 1px `#000000` or `#cccccc` border. It kills the organic atmosphere.
*   **No Default Shadows:** Avoid "Card" shadows from standard UI libraries. Use tonal shifts instead.
*   **No Generic Icons:** Use thin-stroke (1px or 1.5px) custom icons that match the `manrope` weight.
*   **No Crowded Grids:** Do not force 4 cards into a row if 3 allows for more "oxygen" and larger, high-quality photography.

---

## 7. Spacing & Roundedness Scale
*   **Corner Radii:** Use `xl` (1.5rem) for primary containers and `full` for buttons/chips.
*   **Spacing:** Follow a strict 8px grid, but prioritize "Extra-Large" increments (64px, 80px, 120px) for vertical section breathing room.```