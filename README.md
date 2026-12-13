<div align="center">

<img src="assets/vaanisaathi-banner.svg" alt="VaaniSaathi — बोलकर सीखें, a voice-first Hindi science learning companion" width="100%" />

[![React](https://img.shields.io/badge/React-18-149ECA?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Docker](https://img.shields.io/badge/Docker-supported-2496ED?style=for-the-badge&logo=docker&logoColor=white)](https://www.docker.com/)
[![License](https://img.shields.io/badge/License-MIT-2D7656?style=for-the-badge)](LICENSE)

**Learn by speaking. Understand in Hindi. Practice at your own pace.**

</div>

---

## 📚 What is VaaniSaathi?

**VaaniSaathi** is a free, mobile-first Class 10 Science learning prototype built around voice interaction. Learners can choose a topic, listen to simple Hindi explanations, answer a short quiz, and dictate homework notes—all from the browser.

The prototype uses a small set of lesson content bundled with the app and the browser's speech features. It does **not** need an account, backend server, paid API, or API key.

> **Project scope:** VaaniSaathi is a voice-first learning companion for its included lessons, not a generative AI tutor. It does not answer arbitrary science questions or cover the complete Class 10 syllabus.

## ✨ Features

| Feature | What it does |
|---|---|
| 📖 18 starter lessons | Chemistry, Biology, Physics, and the environment |
| 🎙️ Hindi voice input | Uses the browser's Web Speech Recognition API with the `hi-IN` language setting, where supported |
| 🔊 Hindi speech output | Reads explanations and prompts using the browser's Speech Synthesis API |
| ⚡ Quick topic buttons | Start a lesson without using the microphone |
| 🧠 Short quiz | Answer a three-question quiz by speaking or typing |
| 📝 Homework dictation | Dictate an answer, edit the recognised text, and save it locally |
| 💾 Saved notes | Store notes in the browser's `localStorage` and ask VaaniSaathi to read them |
| 📶 Offline app shell | A service worker caches the app shell and same-origin assets after the first successful online load |
| 📱 Mobile-first layout | Designed for a narrow, phone-friendly screen |
| 🐳 Docker support | Build and serve the production app with Docker Compose |

## 🗣️ How it works

The app uses a simple, local lesson-matching flow rather than a cloud AI model.

```mermaid
flowchart TD
    A["Learner speaks or taps a topic"] --> B{"Input method"}
    B --> C["Browser Speech Recognition"]
    B --> D["Quick topic buttons"]
    C --> E["Keyword matching against bundled lessons"]
    D --> E
    E --> F["Hindi lesson explanation"]
    F --> G["Browser Speech Synthesis"]
    F --> H["Quiz or homework dictation"]
    H --> I["Notes saved in localStorage"]
    J["Service worker"] -. "Caches app shell after first load" .-> A
```

### Try these voice commands

| Say this | What happens |
|---|---|
| `Reflection of Light पढ़ाओ` | Starts the Reflection of Light lesson |
| `Photosynthesis पढ़ाओ` | Starts the Photosynthesis lesson |
| `Ohm's Law पढ़ाओ` | Starts the Ohm's Law lesson |
| `Quiz लो` | Starts the short quiz |
| `Answer लिखाओ` | Starts homework dictation |
| `Notes पढ़ो` | Reads saved notes |
| `दोबारा` | Repeats the current lesson segment |
| `आगे` | Moves to the next lesson segment |
| `Help` | Reads example commands and opens help |

You can also use the on-screen buttons when voice input is unavailable.

## 🧰 Built with

| Technology | Role |
|---|---|
| React 18 | User interface |
| TypeScript 5.7 | Application code and type checking |
| Vite 6 | Development server and production bundler |
| Lucide React | Interface icons |
| Web Speech API | Browser speech recognition and speech synthesis |
| localStorage | Local homework-note storage |
| Service Worker + Web App Manifest | App-shell caching and installable-app metadata |
| Docker + Nginx | Production container and static-file serving |

## 🚀 Run locally

### Prerequisites

- [Node.js 20 or later](https://nodejs.org/)
- npm (included with Node.js)

### 1. Clone the repository

```bash
git clone https://github.com/pandeyji0070/VaaniSaathi.git
cd VaaniSaathi
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

The Vite server is configured to listen on port **3000**.

## 🏗️ Production build

The build command runs TypeScript project checks before bundling the app.

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

Open [http://localhost:3000](http://localhost:3000).

## 🐳 Run with Docker

### Prerequisites

Install [Docker Desktop](https://www.docker.com/products/docker-desktop/) or Docker Engine with the Compose plugin.

Build and start VaaniSaathi:

```bash
docker compose up --build
```

Open [http://localhost:3000](http://localhost:3000).

Stop the container:

```bash
docker compose down
```

The Dockerfile builds the Vite app with Node.js and serves the generated static files through Nginx on port 3000.

## 📁 Project structure

```text
VaaniSaathi/
├── public/
│   ├── manifest.webmanifest
│   └── sw.js
├── src/
│   ├── App.tsx          # Main learning interface and voice flows
│   ├── lessons.ts       # Bundled lessons, questions and topic matching
│   ├── main.tsx         # React entry point and service-worker registration
│   └── styles.css       # Mobile-first app styling
├── assets/
│   └── vaanisaathi-banner.svg
├── Dockerfile
├── docker-compose.yml
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## 📶 Browser support and offline use

- Voice input depends on `SpeechRecognition` / `webkitSpeechRecognition` support in the browser. Support varies by browser and device.
- Microphone permission is required. Use localhost during development or a secure HTTPS deployment.
- Speech recognition may depend on an internet connection and may not work offline.
- Hindi speech output depends on the Hindi voices available on the user's device or browser.
- The service worker is registered in production builds. For an offline test, first open the production app while online, wait for it to load, then disconnect and reload.
- Offline support is for the cached app shell and bundled lessons; it does not guarantee offline speech recognition.

**Suggested first test:** Try a current version of Chrome on Android, allow microphone access, and test the quick buttons as a fallback.

## 🔐 Privacy and data

- There is no VaaniSaathi account system or app backend.
- Homework notes are saved in the browser's `localStorage` on the current device. They are not synced to a cloud account.
- Clearing the browser's site data may remove saved notes.
- Voice input uses the browser's Web Speech API. Speech-processing behaviour depends on the browser and its provider; this project does not operate its own speech-recognition server.
- Avoid entering sensitive personal information into saved notes.

## 🧭 Current scope and possible next steps

**Included in this prototype**
- 17 short, curriculum-aligned starter lessons across Chemistry, Biology, Physics, and the environment.
- Browser-based Hindi speech input and output.
- A short quiz and local homework-note workflow.
- Basic service-worker caching and Docker packaging.

**Scope note:** Topic mapping follows the [CBSE Class X Science 2026–27 curriculum](https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart1/Science_SecP1_2026-27.pdf). Topics marked for formative assessment in that syllabus are labelled “अभ्यास” in the lesson picker. This is a set of starter explanations, not full syllabus coverage or a replacement for the prescribed textbook.

**Not included yet**
- Generative or open-ended AI question answering.
- Complete Class 10 Science syllabus coverage.
- User accounts, cloud note sync, teacher dashboards, or a backend database.
- Guaranteed offline speech recognition.

Potential future improvements include adding more curriculum-aligned lessons, expanding quiz coverage, improving accessibility, and testing the offline experience across more devices.

## 🤝 Contributing

Suggestions and bug reports are welcome.

1. Open an issue describing the change or problem.
2. Keep lesson content and voice commands understandable for Hindi and Hinglish learners.
3. Include relevant testing details in pull requests.

## 📄 License

This project is licensed under the **MIT License**. See [LICENSE](LICENSE) for details.

---

<div align="center">

**VaaniSaathi · वाणी साथी**

*सीखना आसान, बस बोलकर।*

[GitHub Repository](https://github.com/pandeyji0070/VaaniSaathi)

</div>
