# Style previews

Show these images to the client **before** starting a reel and ask which style to use. Each strip holds 4 frames from the rendered demo of that style (`assets/style-*/demo/*.mp4`).

| File | Style | One-liner | Best for |
|---|---|---|---|
| `style-a.jpg` | A "3D Keyword" | Dark/light backgrounds, big glossy 3D objects, 2–4 keyword headlines, voice only | faceless tech/AI explainers, tutorials |
| `style-b.jpg` | B "iOS Keynote" | Apple-like UI: kicker + bold headline, iOS cards, players, counters, light/dark/blue themes | personal brand, marketing, step-by-step tips |
| `style-c.jpg` | C "Keynote 3D" | A × B hybrid: cinematic 3D scenes alternate with iOS UI scenes under one chrome | product/app promos, mixed content |
| `style-d.jpg` | D "3D Keyword Talking Head" | Style A over the client's footage: keyword headlines above/below the face, 3D objects beside the speaker, full-screen A inserts | expert talking-head reels (needs footage) |
| `style-e.jpg` | E "Data News" | White editorial news page: channel header + chapter tabs, gold-accent headlines, news cover / post / data cards with count-ups and bars, uppercase literal captions | news, statistics, education/HR data explainers |
| `style-f.jpg` | F "Kinetic Talking Head" | The client's footage cut wide ↔ tight (one camera, two framings), small literal captions, big mixed-size kinetic words on key phrases (one yellow/red accent), flat white/salmon inserts with a cut-out object, tilted screen-recording B-roll | expert / service talking heads: auto, finance, personal brand (needs footage) |
| `style-g.jpg` | G "Editorial Selfie" | The client's phone-selfie head in one take; every sentence an editorial caption stack on the chest (small lead words + one big emphasis word with a meaning-coded treatment: yellow value, pink glow, condensed serif, red warning, white duty); front-loaded mint kinetic insert, light-only generated scene with a translucent backdrop number, client calligraphy page | personal brand, education, faith & values talks, mentoring (needs footage) |
| `style-h.jpg` | H "Before/After Edit" | Hook triple stack with crosses · progress-bar stack · editor-UI white page · dark title-card list: the client's light talking head with kinetic triple stacks (typed lead words, one accent script word, one heavy word + square period); footage shrinks into white price / UI-demo / counter / list pages; one accent drives everything | course / service / SaaS offers, price reveals, demos (needs light footage) |
| `style-i.jpg` | I "Red Product Demo" | Tree diagram on the crimson grid page · desktop window with the chat prompt + blur-rise step list · dark card stack on the pale-pink page · CTA keyword in orange over the head; big single condensed words hard-cut on every word | tutorials, product / AI-tool demos, content workflows (screens required, footage optional) |

Regenerate after a demo changes: extract 4 settled frames (text fully revealed, not mid-transition) at 360 px width and `hstack` them, as in `scripts/make_previews.sh`.
The 4 instants used for each strip are in `timestamps.json` (reuse them when regenerating).

**Branded previews:** when the client has brand colours/font, `scripts/make_brand_previews.sh work/<slug> [a b c d e f g h i]` renders the same 4 instants of each demo with the client's brand layer into `work/<slug>/previews/style-<x>.jpg` (these files stay untouched) — see `references/branding.md`.
