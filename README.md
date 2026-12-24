# ECMD Research Group Website — Penn State

A modern, zero-dependency static website built for **Dr. Bed Poudel's Energy Conversion Materials and Devices (ECMD)** group at Penn State University, ready to deploy directly to **Vercel**.

## What's Inside
- `index.html` — Alternating dark/light layout with hero, research thrusts tab switcher, interactive Thermoelectric Power & ZT Lab, facilities, publications, people, news, and contact footer.
- `styles.css` — Responsive design system matching the dark `#0a0a0c` / crisp white / royal-blue `#2563eb` aesthetic.
- `app.js` — Scroll-driven thermal lattice hero canvas, live P/N thermoelectric couple simulation & η-vs-ΔT curve, research tab switcher, and publication search/filter/copy-citation controls.
- `data/publications.json` — Clean JSON data file for publications. Add or update papers here without touching HTML.
- `vercel.json` — Clean URL config for instant Vercel deployment.

## Deploy to Vercel in 2 Minutes
1. Push this folder to a new GitHub repository (e.g., `ecmd-psu-website`).
2. Go to [vercel.com](https://vercel.com) → **Add New → Project** → select the repository.
3. Click **Deploy** (no build command or framework config needed).

## Updating Publications
Edit `data/publications.json` and add a new object:
```json
{
  "id": "unique-id",
  "year": 2026,
  "category": "Thermoelectrics",
  "venue": "Journal Name",
  "title": "Paper title",
  "authors": "A. Author, B. Poudel",
  "highlight": "One-sentence summary of the result.",
  "url": "https://doi.org/...",
  "badge": "Featured"
}
```

## Local Preview
Run any static server in this folder (required so `fetch('data/publications.json')` works):
```bash
python -m http.server 8000
```
Then open `http://localhost:8000`.
