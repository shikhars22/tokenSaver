---
name: tactile-industrial-ui
description: >-
  Tactile Industrial 3D UI design system inspired by @waithowstudio (Reel
  DhIwKPMp4m1 & waithowstudio.com). Use whenever designing or building UI
  components, landing pages, dashboards, or Stitch DESIGN.md specs for AI Quota
  Saver so every surface has brushed-metal bezels, glossy 3D white spheres/knobs,
  recessed vermilion (#ED2D06) tracks, studio-lit dark/light pedestals, and
  spring micro-interactions with zero AI slop.
---

# Tactile Industrial 3D UI Design System

Hardware-inspired, tactile 3D interface system combining **matte studio charcoal (`#161616`)**, **neutral light stone (`#E9E9E9`)**, **brushed aluminum/cool gray bezels**, **glossy 3D white spheres/caps**, and **vivid vermilion orange-red (`#ED2D06` / `#D42804`)** active states.

---

## 1. Color & Material Tokens

### Surfaces & Pedestals
- **Dark Studio Canvas:** `#141416` to `#161616` with `14px × 14px` radial dot-matrix (`rgba(255,255,255,0.08)`).
- **Dark Pedestal Card:** `#101010` with top-lit studio sheen (`linear-gradient(180deg, rgba(255,255,255,0.05) 0%, transparent 45%)`), `1px solid rgba(255,255,255,0.08)`, and deep contact shadow (`0 30px 60px rgba(0,0,0,0.45)`).
- **Light Act Canvas:** `#E9E9E9` with `14px × 14px` dot-matrix (`rgba(0,0,0,0.07)`), `#FFFFFF` elevated cards (`0 20px 50px rgba(0,0,0,0.07)`).
- **Brushed Aluminum / Cool Gray Bezel:**
  - Outer chamfered metallic rim: `linear-gradient(145deg, #E4E7EC 0%, #B8BEC7 38%, #6D737D 72%, #9CA3AF 100%)`
  - Inner recessed shadow: `inset 0 3px 8px rgba(0,0,0,0.55), inset 0 -1px 2px rgba(255,255,255,0.35)`
- **Glossy 3D White Sphere / Knob:**
  - `radial-gradient(circle at 32% 28%, #FFFFFF 0%, #F1F3F5 52%, #C5CBD3 88%, #9AA1AB 100%)`
  - Contact shadow: `0 8px 18px rgba(0,0,0,0.45), inset 0 -3px 6px rgba(0,0,0,0.12)`
- **Vermilion Recessed Track / Active Core:**
  - `#ED2D06` / `#D42804` with `linear-gradient(180deg, #D42804 0%, #ED2D06 55%, #FF5A2A 100%)` and `inset 0 3px 8px rgba(0,0,0,0.42)`.

### Typography
- **Primary Font:** `Inter Tight` (weights `400–700`, bundled offline for local Windows builds; `-0.03em` to `-0.05em` display tracking).
- **Step Counters & Provenance Labels:** Monospace uppercase (`01 / 10`, `02 / 10`) in `#ED2D06`.
- **Dual-Tone Headlines:** `#FFFFFF` + `#8F8F8F` on dark; `#111111` + `#5C5C5C` on light.
- **Subtitles:** Lowercase vermilion (`snaps back round.`, `never lose quota unexpectedly.`).

---

## 2. The 10 Signature Micro-Interactions (Pure CSS + Motion, No Heavy WebGL)

1. **Toggle Squash (`01`):** Brushed-aluminum pill bezel + recessed vermilion track + glossy 3D white sphere knob that squashes (`scaleX(1.22) scaleY(0.86)`) on press and springs round on release (`cubic-bezier(.34,1.56,.64,1)`).
2. **Hold to Confirm (`02`):** Destructive actions (e.g., Wipe Local DB) require a press-and-hold radial/linear vermilion fill ring inside a brushed-metal pill button.
3. **Magnetic Button (`03`):** Primary pill CTAs subtly follow cursor offset (`±6px`), elevate on hover, and rotate their circular 3D white arrow cap `-45deg`.
4. **Tab Pill Glide (`04`):** Sliding vermilion pill indicator inside a recessed dark aluminum track (`#1C1C1E`) using shared `layoutId` spring physics.
5. **Skeleton Handoff (`05`):** Smooth cross-fade from machined metallic shimmer bars to live data cards without layout jump.
6. **Button to Progress (`06`):** Sync/Optimizer action buttons morph smoothly into an inline progress bar (`Syncing...` → `Synced ✓`).
7. **Origin-Aware Menu (`07`):** Top-right 4-dot floating menu opens from its exact trigger corner with spring scale + backdrop blur.
8. **Search Expand (`08`):** Docs/FAQ search pill expands horizontally from a compact circular button on focus/click.
9. **Velocity Tilt (`09`):** Subtle 3D perspective tilt (`perspective(900px) rotateX/Y`) on pedestal cards driven by cursor `--mx`/`--my` + radial studio spotlight.
10. **Tactile Slider & Sticky Summary (`10`):** Recessed aluminum slider track, vermilion fill, glossy 3D white spherical thumb, paired with a sticky right-hand summary card (`top: 90px`).

---

## 3. Anti-AI-Slop & 16 GB RAM No-GPU Rules

- **No generic purple/blue neon gradients, no floating stock blobs, no Three.js/WebGL bloat.**
- Use **layered CSS gradients, `inset` bevels, SVG dot-matrices, and GPU-composited `transform`/`opacity` only** so everything runs at 60 fps on a 16 GB RAM no-GPU Windows laptop.
- Always pair tactile 3D aesthetics with explicit AI Quota Saver provenance pills (`Measured`, `Estimated`, `Stale`, `Unavailable`, `Internal/Unverified`).

---

## 4. Google Stitch Free-Plan Optimization Rules

When working with Google Stitch on a **free plan**:
1. **Batch edits & screens:** Consolidate all layout, theme, and component requirements into a single well-structured prompt (with this `DESIGN.md` attached) instead of firing multiple tiny regeneration prompts.
2. **Generate 1–2 hero/key screens first** (Landing + Dashboard) to lock the `DESIGN.md` tokens, then use targeted `edit-design` or local `design-to-code` rather than regenerating 5–10 variants.
3. **Inspect locally before calling Stitch:** Prototype and polish interactive micro-interactions in local HTML/React (`designShowcase.html`) so Stitch credits are spent only on high-value layout/visual synthesis.
