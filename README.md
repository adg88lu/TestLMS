# Künstliche Intelligenz — Informativer Leitfaden

Static AI education website — English by default, German via **DE** button in the nav. Covers neural networks, loss functions, backpropagation, architectures, and AI governance.

## Struktur

| Datei | Inhalt |
|-------|--------|
| `index.html` | Hauptseite: Geschichte, Funktionen, Loss, Backpropagation, Training, Architekturen, Evaluation, moderne KI |
| `governance.html` | KI-Governance, EU AI Act, menschliche Aufsicht |
| `styles.css` | Gemeinsames Design (Playfair Display + DM Sans, Lake-Summer-Palette) |
| `i18n.js` | German translations (324 keys) |
| `app.js` | Language toggle (EN default, DE button in nav) |

## Lokal öffnen

```bash
python3 -m http.server 8765
```

Dann [http://localhost:8765/](http://localhost:8765/)

## Deployment

Projekt als **Static Site** hosten (z. B. Vercel, Netlify, GitHub Pages). Kein Build-Schritt erforderlich.

- **Root-Verzeichnis:** `.`
- **Build Command:** *(leer)*
- **Output Directory:** `.`

### GitHub Pages

Repository-Einstellungen → Pages → Source: Deploy from branch → `main` / `/ (root)`.

### Vercel

Neues Projekt importieren, Framework Preset: **Other**, kein Build Command.
