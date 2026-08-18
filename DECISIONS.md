# DECISIONS.md — Ascent

## 1. Why this approach over the obvious alternative?

The obvious move was a generic SaaS landing page: hero, feature grid, pricing, done. I rejected
that because the brief explicitly grades on taste and restraint, not template assembly. Instead
I built the page around one real insight from my own practice habit: a LeetCode streak counter
hides more than it shows. You can hold a 200-day streak by solving easy array problems every
day and never touch graphs or DP. So the whole page argues a single point (mastery over streaks)
and every visual reinforces it: topic-mastery "food" cards where a full pizza/donut/pie/cake
means real mastery, not just activity, and a weak-spot card that visually "goes cold" instead of
just showing a percentage. The design has a point of view instead of being a features list.

## 2. One trade-off made under the time limit

Everything here is a static, client-side mock. Clicking "Start tracking" opens a modal that
collects a LeetCode username and email, but there's no backend, no real LeetCode API call, no
actual mastery calculation. The Practice/Review toggle swaps between two hardcoded data sets
instead of pulling anything real. With a real week, I'd build a thin backend that hits LeetCode's
public GraphQL endpoint for submission history, actually compute topic-weighted mastery scores
(difficulty x recency x whether an editorial was needed), and persist a real account instead of a
form that just shows a success state.

## 3. Where I used AI tools, and what I verified/changed

I used Claude to help scaffold the CSS/HTML structure quickly (layout grid, animation timing,
the conic-gradient mask technique for the food-progress cards) since I was working under a hard
overnight deadline. Every design decision, the topic-over-streak concept, the specific foods
chosen per topic, the copy, the honesty constraint on stats, was mine, and I went through the
code section by section afterward to understand exactly how each piece works: why the pizza
mask uses a conic-gradient percentage instead of an SVG arc, why the boat drift/bob animations
are split across two elements instead of combined, and why pointer-events had to be re-enabled
specifically on the shell click target. I can walk through any part of this line by line.
