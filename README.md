# Fresh Picks

A PWA for browsing new TV shows and movies — ratings, season dates, and streaming estimates.

## Setup

### 1. Create a GitHub repo
- Go to github.com → New repository
- Name it `fresh-picks` (or anything you like)
- Set it to **Public**
- Do NOT initialize with a README (you already have one)

### 2. Push these files
```bash
cd fresh-picks
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/fresh-picks.git
git push -u origin main
```

### 3. Enable GitHub Pages
- Go to your repo → Settings → Pages
- Source: **Deploy from a branch**
- Branch: `main` / `/ (root)`
- Save — your app will be live at `https://YOUR_USERNAME.github.io/fresh-picks`

### 4. Add to iPhone home screen
- Open the URL in Safari on your iPhone
- Tap the Share button (box with arrow)
- Tap "Add to Home Screen"
- Done — it runs like a native app

---

## Adding your TMDB API key (when ready)

1. Get a free API key at themoviedb.org → Settings → API
2. Open `js/app.js`
3. Find the comment block at the bottom: `TMDB LIVE DATA`
4. Paste your Read Access Token where it says `YOUR_API_READ_ACCESS_TOKEN_HERE`
5. Replace the `loadContent()` function with the one in the comment block
6. Push to GitHub — live data will load automatically

## File structure

```
fresh-picks/
├── index.html          # App shell
├── manifest.json       # PWA manifest (makes it installable)
├── css/
│   └── style.css       # All styles
├── js/
│   ├── data.js         # Mock data + streaming estimate logic
│   └── app.js          # Rendering + filter logic
└── icons/
    ├── icon-192.png    # App icon (add your own)
    └── icon-512.png    # App icon large (add your own)
```

## Icons
The `icons/` folder needs two PNG files: `icon-192.png` and `icon-512.png`.
You can generate them at **realfavicongenerator.net** — upload any image and it'll export both sizes.
