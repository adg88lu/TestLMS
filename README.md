# Artificial Intelligence — Educational Guide

Static AI education website — English by default, German via **DE** button in the nav. Covers neural networks, loss functions, backpropagation, architectures, and AI governance.

## Structure

| File | Content |
|------|---------|
| `index.html` | Main page: history, functions, loss, backpropagation, training, architectures, evaluation, modern AI |
| `governance.html` | AI governance, EU AI Act, human oversight |
| `styles.css` | Shared design (Playfair Display + DM Sans) |
| `i18n.js` | German translations (324 keys) |
| `app.js` | Language toggle (EN default, DE button in nav) |

## Run locally

```bash
python3 -m http.server 8765
```

Then open [http://localhost:8765/](http://localhost:8765/)

## Deployment

Host as a **Static Site** (e.g. Vercel, Netlify, GitHub Pages). No build step required.

- **Root directory:** `.`
- **Build command:** *(empty)*
- **Output directory:** `.`

### GitHub Pages

Repository Settings → Pages → Source: Deploy from branch → `main` / `/ (root)`.

### Vercel

Import project, Framework Preset: **Other**, no build command.
