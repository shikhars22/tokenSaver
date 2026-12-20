# AI Quota Saver — Quality Metrics & Reviewer Rubric

Each version (`v1`, `v2`, ...) is evaluated by a **fresh reviewer subagent** on three metrics (each scored `0–10`, overall = mean):

1. **Readability (`0–10`):**
   - Plain, straightforward human language (no corporate/engineering jargon on the landing page).
   - A new user immediately understands *what AI Quota Saver does*, *why 5-hour resets still hit 7-day lockouts*, and *exactly what to click* in under 15 seconds.
2. **Reader Retention (`0–10`):**
   - Strong above-the-fold hook, scannable visual cards, interactive controls (live Light/Dark toggle, Quota Dials, Liquid Capsule, What-If Simulator sliders, Prompt Optimizer, 3-step visual guide) that keep the reader engaged.
3. **Visual Style (`0–10`):**
   - Faithful **Soft Neumorphic Light + Dark Mode** matching the 4 reference images: warm alabaster (`#ECECE8`) & deep matte charcoal (`#1C1D20`), dual-sided soft shadows, recessed inset wells, segmented pill switcher, recessed circular ring gauges with glowing coral-tangerine (`#FF5A2C`) arcs, circular tick dial, vertical liquid capsule meter, and sun/moon theme toggle.

**Target Gate:** Overall score **`>= 9.0 / 10`** (with all automated tests passing in both Light and Dark modes).
