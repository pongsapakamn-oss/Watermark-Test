# Rainbow Watermark

A standalone, GitHub-ready webpage with:

- Your logo used as the watermark shape
- Smooth rainbow-printing colors blending from red/orange through yellow and green to blue
- Automatic watermark movement when the phone changes between portrait and landscape
- The ID card and logo positions stay fixed while the rainbow colors sweep inside the logo
- Watermark attached to an ID-card container, clipped inside its boundaries, and scaled with the card
- Uses the supplied DocPocket black watermark pattern in the same positions as the reference card
- Responsive iPhone layout
- No framework, build step, database, or DocPocket code

## Add your own logo

The card watermark is stored in `watermark-logo.png`. Replace that file only if you want to use a different watermark pattern.

## Run it

Open `index.html` directly in a browser, or publish the folder with GitHub Pages, Vercel, or Netlify.

## Upload to GitHub

Create a new repository and upload these five files:

```text
index.html
style.css
script.js
watermark-logo.png
```

The `README.md` is optional.
