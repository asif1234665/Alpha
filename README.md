# Alpha – Job Swiper & AI Resume Builder

A **premium‑looking** web application that lets users swipe through legitimate job postings, interact with an AI assistant, and generate an ATS‑friendly resume.

## Features
- **Job Swiping** – Like a Tinder UI for jobs (like, skip, save). All data stored locally.
- **AI Assistant** – Placeholder chat UI (plug in any LLM API later).
- **Resume Builder** – Fill a simple form, instantly see a clean HTML resume that can be printed or saved as PDF.
- **Premium Design** – Dark‑mode, glass‑morphism, smooth animations, Google Inter font.
- **Fully Static** – No server required; just open `index.html` in a browser.

## Project Structure
```
alpha-webapp/
│   index.html          # Main entry point with navigation
│   style.css           # Premium UI styling
│   app.js              # Core logic (navigation, swiping, chat, resume)
│   jobs.json           # Sample job data (replace with a real source)
│   resume.html         # ATS‑friendly resume preview (reads form data)
│   .gitignore          # Common ignore patterns
│   README.md           # This file
```

## Getting Started
1. **Clone the repo** (or download the ZIP).
2. Open `index.html` in your browser.
3. Explore the three tabs – Jobs, Resume Builder, AI Assistant.
4. To integrate a real AI model, replace the stub in `app.js` with an API call.
5. To use real job data, replace `jobs.json` with an API endpoint or CSV.

## Deploying (optional)
You can host the static files on GitHub Pages, Netlify, Vercel, or any static‑file host.

---
*Created for the **Kaggle 5‑day AI Agent course**.*
