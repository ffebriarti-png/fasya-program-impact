# Fasya Program Impact

i would like a very minimalist one. This is my cv for now. (Personal website for Nur Fasya Febriarti, built from the attached CV "Fasya_CV_Program Manager.pdf", in the "Raw Monospace" direction: "shape my personal website around the terminal-inspired typography and stark contrast.")

## Locked
- Visual direction "Raw Monospace", picked by the user: "shape my personal website around the terminal-inspired typography and stark contrast." Look like a printed spec sheet / terminal manifest: black ink on paper-white, 1px black gridlines, monospace type throughout.
- Tokens from the picked screen: paper #f4f4f1, ink #0a0a0a, mute #6b6b66, rules #0a0a0a 1px, signal red #ff2a00 used only sparingly (a small status dot and a hovered row's ID). Font: JetBrains Mono (400/500/700/800) everywhere. Base text 13px/20px, metadata 11.5px uppercase-ish labels, headline ~26px extrabold tight tracking. Square corners, no shadows.
- Chrome from the picked screen: header as a bordered grid row — name mark left, a muted status line (signal dot + location/time-style metadata), and numbered nav links on the right (e.g. 01:INDEX, 02:WORK, 03:CONTACT) with inverted black hover/active state. Section rows with a narrow left label column ("§00 / …") and content right. Tables with inverted row hover.
- "very minimalist" (user's words): pare the attached screen down — fewer sections, lots of quiet, no decorative extras. The picked screen and file are reference for look only; its example content (K.VOSS, systems engineer, repos, PGP) is placeholder and must not appear.
- Content comes from the CV: name, Program Manager summary (5+ yrs, cross-functional programs, 15 teams / ~200 stakeholders, GenAI process improvements), experience (Bank Indonesia Rep Office NY — Trade & Investment Analyst 2025–present; Big Red Ventures — Investment Associate 2024–2025; Tokopedia (GoTo/ByteDance) — Product Manager 2022–2024, Associate PM 2020–2022) with a few key outcomes, Key Project (AI-Driven VC Analysis Platform), education (Cornell MBA; ITB B.Eng. Cum Laude), core skills, and email contact ffebriarti@gmail.com. Do not show the phone number publicly.
- Start a new project; the user's existing "Your Personal Space" site is separate and untouched.

## Open
- Exact section set and order, how much CV detail to show vs. keep terse, mobile/tablet layouts worked out from the desktop one, accessibility, and fixing any craft flaws.
- Whether to include a downloadable CV link (use the attached PDF if helpful).

Build a real working app, not a clickable prototype; the screen files show layout, content and look and are never code to copy. The screens are the moments the user designed, not the whole product. Before building, walk through each flow as its user would and design what the pictures leave out, as a product designer would for this product. Add nothing a user of this product would never meet, and keep an app the user wants simple, simple. Fill product gaps only, never a look the design set: reuse the tokens, chrome and parts of the screen. Look at the screen's picture before writing code. The screen's example copy is placeholder; use the CV's content. Build and check at desktop 1280×832 and on phone 393×764. After building, screenshot the app at those sizes, compare with the picture, and fix every visual difference you didn't choose. End your reply with "Changed from the mockups": each deliberate change and why, and "Added beyond the mockups": each step, state or interaction you built that no screen shows.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/3ea3b2b6-f69f-4878-8e30-56c6f2826f40).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
