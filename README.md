# Sairaj Pratap Mahadik — Portfolio

Personal portfolio website for Sairaj Pratap Mahadik, Full-Stack AI Developer and Prompt Engineer at Zensar Technologies (Client: NVIDIA).

## Structure

```
portfoliosairaj/
├── index.html        # Single-page site (all sections)
├── css/styles.css    # Theme, animations, responsive rules
└── js/main.js        # Particles, cursor, typing, reveals, counters, tilt
```

No build step, no dependencies. Pure HTML/CSS/JS.

## Run locally

Just open `index.html` in a browser, or serve it:

```powershell
python -m http.server 8000
# then visit http://localhost:8000
```

## Deploy

**Render (Static Site)**
1. Push these files to a GitHub repository.
2. Render dashboard → New → Static Site → connect that repo.
3. Leave Build Command empty; set Publish Directory to `.` (repo root). The `render.yaml` blueprint in this repo already encodes this.
4. Site goes live at `https://portfoliosairaj.onrender.com` (rename it under Settings → Name).

**GitHub Pages**
1. Push these files to the `main` branch of a repository.
2. Repository → Settings → Pages → Source: `Deploy from a branch` → `main` / root.
3. Site goes live at `https://<username>.github.io/<repo>/`.

**Vercel**
```powershell
npx vercel          # from this folder; accept defaults (static site)
```

## Customizing

- All content (experience, projects, skills, education, certifications, achievements, contact) lives in `index.html`.
- Colors and fonts are variables at the top of `css/styles.css` (`--accent`, `--accent-2`, `--accent-3`, `--grad`, fonts).
- The hero typing phrases are the `phrases` array in `js/main.js`.
- Project GitHub/demo links currently point to the profile links from the resume; replace them with the exact repository/demo URLs when ready.
- The projects section lists four flagship works: CiteGuard (Hybrid RAG), PlayPulse AI (App Review Intelligence & Reply Copilot), the e-governance OCR portal (94.3% accuracy), and the Portfolio AI Copilot embedded on this page. Keep the same card markup when adding more.

## AI Portfolio Copilot

The site includes a built-in AI chatbot (floating "Ask AI" button, bottom-right):

- **Offline retrieval mode (default):** a citation-first mini-RAG over the portfolio's own knowledge base in `js/main.js` (`KB` array). It scores the question against section documents, answers only from matches, streams the reply, and attaches clickable citation pills that scroll to the source section (`[Experience]`, `[Projects — Hybrid RAG]`, etc.). If retrieval confidence is low it abstains and points to contact instead — mirroring CiteGuard's zero-hallucination design.
- **Optional live LLM mode:** open the ⚙ settings inside the widget and paste a Google Gemini API key. The key is stored only in the visitor's browser (localStorage) and sent only to Google's Gemini API; answers stay grounded in the same portfolio context with citations and abstention. If the API call fails, it silently falls back to offline mode.
- To tune answers or add sections, edit the `KB` entries and `answer` fields in `js/main.js`.
