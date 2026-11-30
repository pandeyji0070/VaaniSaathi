# VaaniSaathi – Voice-first Science Learning MVP

A free, mobile-first Class 10 Science learning prototype. It uses local lesson content, browser speech APIs, and localStorage. No login, backend, paid API, or secret key is required.

## Features
- Three Hindi Science lessons: Reflection of Light, Photosynthesis, Ohm's Law
- Browser speech input (where supported) and Hindi speech output
- Quick buttons so the demo works even without microphone support
- Three-question quiz
- Homework dictation with editable text and local note saving
- Offline app-shell caching after the first successful load
- Docker setup on port 3000

## Run locally
Requirements: Node.js 20+ and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Production build
```bash
npm install
npm run build
npm run preview
```

## Run with Docker
Requirements: Docker Engine/Desktop with Compose.

```bash
docker compose up --build
```

Open http://localhost:3000

Stop:
```bash
docker compose down
```

## GitHub
1. Create a new **public** repository on GitHub named `vaanisaathi`.
2. Extract this ZIP.
3. Open a terminal in the extracted folder and run:

```bash
git init
git add .
git commit -m "Build VaaniSaathi MVP"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/vaanisaathi.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username.

## Browser and offline limitations
- Voice input uses the browser's Web Speech API. Support varies by browser/device; Chrome on Android is a sensible first test target.
- Speech recognition may require an internet connection and may not work offline.
- Hindi voice output depends on installed device voices.
- The app shell and local lessons are cached after the first successful load. Test offline by opening the app once online, then enabling airplane mode and reloading.
- This is a prototype with local lesson content, not a generative AI tutor. Do not claim that it can answer arbitrary science questions.

## Privacy
Dictated notes are stored in this browser's localStorage on the device. There is no account or cloud sync. Avoid storing sensitive personal information.
