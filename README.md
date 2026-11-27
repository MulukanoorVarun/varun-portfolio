# Mulukanoor Varun — Portfolio

Personal portfolio site. Plain HTML, CSS and JavaScript with no build step, ready for GitHub Pages.

```text
index.html                       The whole site (one page)
css/style.css                    Styles
js/main.js                       Menu, scroll animations, typing effect, counters, copy-email
assets/varun.jpg                 Portrait
assets/Mulukanoor-Varun-Resume.pdf  Résumé download
```

## Publish on GitHub Pages

To get the address `https://mulukanoorvarun.github.io/`, name the repository **`mulukanoorvarun.github.io`**:

```bash
git init
git add .
git commit -m "Portfolio"
git branch -M main
git remote add origin https://github.com/mulukanoorvarun/mulukanoorvarun.github.io.git
git push -u origin main
```

Then in **Settings → Pages**, choose **Deploy from a branch**, `main`, `/ (root)`.

## Updating

- **Résumé:** replace `assets/Mulukanoor-Varun-Resume.pdf` (keep the file name).
- **Project links:** the "Google Play" buttons currently open a Play Store search for each app. Replace each `href` with the app's exact store link.
