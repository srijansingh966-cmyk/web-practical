# Web Development Laboratory — Set C (`RU-100-01-00002-V2`)

**University:** Rungta International Skills University, Bhilai  
**Department:** School of Computer Science and Engineering  
**Student:** Srijan Singh (`srijansingh966-cmyk`)

This repository contains all five unit-wise practicals for Set C, built with clean HTML5, CSS3, and vanilla JavaScript — with zero external dependencies and local SVG/WAV assets so every page works both offline and on live hosting.

## Practicals Overview

| Practical | Unit | Topic | File / Folder |
| --- | --- | --- | --- |
| Hub | — | Index page linking all 5 practicals | [`index.html`](index.html) |
| Practical 1 | Unit 1: HTML Fundamentals | Personal Profile Webpage | [`practical1.html`](practical1.html) |
| Practical 2 | Unit 2: HTML5 Web Page Development | College Fest Information Page (`UtsavTech 2027`) | [`practical2.html`](practical2.html) |
| Practical 3 | Unit 3: CSS | Product Showcase Webpage (`TechKart`) | [`practical3.html`](practical3.html) + [`css/practical3.css`](css/practical3.css) |
| Practical 4 | Unit 4: JavaScript Fundamentals | Interactive Student Marks Calculator | [`practical4.html`](practical4.html) + [`css/practical4.css`](css/practical4.css) + [`js/practical4.js`](js/practical4.js) |
| Practical 5 | Unit 5: Web Hosting & Deployment | Personal Portfolio Website | [`practical5/`](practical5/) (`index.html`, `css/`, `js/`, `images/`) |

## Project Structure

```text
web-dev-lab-set-c/
├── index.html
├── practical1.html
├── practical2.html
├── practical3.html
├── practical4.html
├── css/
│   ├── practical3.css
│   └── practical4.css
├── js/
│   └── practical4.js
├── images/
│   ├── profile.svg
│   ├── fest-tech.svg
│   ├── fest-music.svg
│   ├── fest-dance.svg
│   ├── prod-headphones.svg
│   ├── prod-watch.svg
│   ├── prod-keyboard.svg
│   └── prod-speaker.svg
├── media/
│   └── fest-anthem.wav
└── practical5/
    ├── index.html
    ├── css/
    │   └── style.css
    ├── js/
    │   └── script.js
    └── images/
        ├── profile.svg
        ├── project-fest.svg
        ├── project-shop.svg
        └── project-calc.svg
```

## Push to GitHub

Repository: `https://github.com/srijansingh966-cmyk/web-practical.git`

```powershell
git remote add origin https://github.com/srijansingh966-cmyk/web-practical.git
git branch -M main
git push -u origin main
```

## Public Submission Links

- **Repository:** https://github.com/srijansingh966-cmyk/web-practical
- **Practical 1 (Personal Profile):** https://github.com/srijansingh966-cmyk/web-practical/blob/main/practical1.html
- **Practical 2 (College Fest Page):** https://github.com/srijansingh966-cmyk/web-practical/blob/main/practical2.html
- **Practical 3 (Product Showcase CSS):** https://github.com/srijansingh966-cmyk/web-practical/blob/main/practical3.html
- **Practical 4 (Student Marks Calculator JS):** https://github.com/srijansingh966-cmyk/web-practical/blob/main/practical4.html
- **Practical 5 (Personal Portfolio Website):** https://github.com/srijansingh966-cmyk/web-practical/tree/main/practical5
- **Live Site (after enabling GitHub Pages):** https://srijansingh966-cmyk.github.io/web-practical/

## Deploy (Netlify / Vercel / GitHub Pages)

- **GitHub Pages:** Repo Settings → Pages → Source: `Deploy from a branch` → `main` / `(root)`.
- **Netlify / Vercel:** Import the GitHub repository. Leave the root directory blank to host the full lab hub, or set Publish / Root Directory to `practical5` to host only the Practical 5 portfolio.
