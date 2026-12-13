import { useEffect, useRef, useState } from "react";
import { BookOpen, HelpCircle, Mic, MicOff, Pause, Play, RotateCcw, Volume2, CheckCircle2, XCircle, NotebookPen } from "lucide-react";
import { findLesson, lessons, normalize, type Lesson } from "./lessons";

type AppState = "IDLE" | "LISTENING" | "SPEAKING" | "LESSON" | "QUIZ" | "DICTATION";
type SpeechRecognitionResult = { transcript: string };
type SpeechRecognitionEvent = { results: ArrayLike<ArrayLike<SpeechRecognitionResult>> };
type SpeechRecognitionErrorEvent = { error: string };
type Recognition = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: SpeechRecognitionEvent) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEvent) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
};
type RecognitionConstructor = new () => Recognition;

declare global {
  interface Window {
    SpeechRecognition?: RecognitionConstructor;
    webkitSpeechRecognition?: RecognitionConstructor;
  }
}

const yesWords = ["haan", "ha", "ji", "yes", "sahi", "theek hai", "हाँ", "हां", "जी", "सही"];
const noWords = ["nahi", "na", "no", "galat", "नहीं", "ना", "गलत"];
type TopicQuestion = { question: string; accepted: string[]; topic: string };

export default function App() {
  const [state, setState] = useState<AppState>("IDLE");
  const [message, setMessage] = useState("नमस्ते! मैं वाणी साथी हूँ। बोलिए, आज क्या सीखना है?");
  const [heard, setHeard] = useState("");
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [lessonIndex, setLessonIndex] = useState(0);
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [quizAnswer, setQuizAnswer] = useState("");
  const [quizQuestions, setQuizQuestions] = useState<TopicQuestion[]>([]);
  const [dictation, setDictation] = useState("");
  const [savedNotes, setSavedNotes] = useState<string[]>(() => {
    try { return JSON.parse(localStorage.getItem("vaani-notes") || "[]"); } catch { return []; }
  });
  const [helpOpen, setHelpOpen] = useState(false);
  const [micError, setMicError] = useState("");
  const [offline, setOffline] = useState(!navigator.onLine);
  const [failures, setFailures] = useState(0);
  const recognitionRef = useRef<Recognition | null>(null);
  const stateRef = useRef<AppState>("IDLE");

  useEffect(() => { stateRef.current = state; }, [state]);
  useEffect(() => {
    const online = () => setOffline(false);
    const off = () => setOffline(true);
    window.addEventListener("online", online);
    window.addEventListener("offline", off);
    return () => {
      window.removeEventListener("online", online);
      window.removeEventListener("offline", off);
      recognitionRef.current?.stop();
      window.speechSynthesis?.cancel();
    };
  }, []);

  function say(text: string, nextState: AppState = "SPEAKING") {
    recognitionRef.current?.stop();
    setMessage(text);
    setState(nextState);
    if (!("speechSynthesis" in window)) {
      setState(nextState === "SPEAKING" ? "IDLE" : nextState);
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "hi-IN";
    utterance.rate = 0.88;
    utterance.onend = () => setState((current) => current === "SPEAKING" ? "IDLE" : current);
    utterance.onerror = () => setState((current) => current === "SPEAKING" ? "IDLE" : current);
    window.speechSynthesis.speak(utterance);
  }

  function stopSpeech() {
    window.speechSynthesis?.cancel();
    recognitionRef.current?.stop();
    setState("IDLE");
  }

  function startListening() {
    const Constructor = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Constructor) {
      setMicError("इस browser में voice recognition उपलब्ध नहीं है। Chrome में कोशिश करें या नीचे दिए demo buttons इस्तेमाल करें।");
      setHelpOpen(true);
      return;
    }
    window.speechSynthesis?.cancel();
    recognitionRef.current?.stop();
    const recognition = new Constructor();
    recognition.lang = "hi-IN";
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.onresult = (event) => {
      const transcript = event.results[0]?.[0]?.transcript || "";
      setHeard(transcript);
      setFailures(0);
      handleCommand(transcript);
    };
    recognition.onerror = (event) => {
      setMicError(event.error === "not-allowed" ? "Microphone permission नहीं मिली। Browser settings में microphone allow करें।" : "आवाज़ साफ़ नहीं मिली। दोबारा कोशिश करें।");
      setFailures((count) => count + 1);
      setState("IDLE");
    };
    recognition.onend = () => setState((current) => current === "LISTENING" ? "IDLE" : current);
    recognitionRef.current = recognition;
    setMicError("");
    setState("LISTENING");
    try { recognition.start(); } catch { setState("IDLE"); setMicError("Microphone शुरू नहीं हो पाया। Retry करें।"); }
  }

  function startLesson(lesson: Lesson) {
    setActiveLesson(lesson);
    setLessonIndex(0);
    setState("LESSON");
    say(`${lesson.title}. ${lesson.explanation[0]}`, "LESSON");
  }

  function nextLesson() {
    if (!activeLesson) return;
    const next = Math.min(lessonIndex + 1, activeLesson.explanation.length - 1);
    setLessonIndex(next);
    say(activeLesson.explanation[next], "LESSON");
  }

  function repeatLesson() {
    if (!activeLesson) return;
    say(activeLesson.explanation[lessonIndex], "LESSON");
  }

  function startQuiz() {
    const questionBank = lessons.flatMap((lesson) => lesson.questions.map((question) => ({ ...question, topic: lesson.title })));
    const shuffled = [...questionBank];
    for (let index = shuffled.length - 1; index > 0; index--) {
      const swapIndex = Math.floor(Math.random() * (index + 1));
      [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
    }
    const selected = shuffled.slice(0, 3);
    setQuizQuestions(selected);
    setActiveLesson(null);
    setQuizIndex(0);
    setQuizScore(0);
    setQuizAnswer("");
    setState("QUIZ");
    if (selected[0]) say(`पहला सवाल। ${selected[0].question}`, "QUIZ");
  }

  function checkQuiz(answer: string) {
    const current = quizQuestions[quizIndex];
    if (!current) return;
    const normalizedAnswer = normalize(answer);
    const correct = current.accepted.some((word) => normalizedAnswer.includes(normalize(word)));
    const updatedScore = quizScore + (correct ? 1 : 0);
    setQuizScore(updatedScore);
    const nextIndex = quizIndex + 1;
    setQuizAnswer("");
    if (nextIndex >= 3) {
      setQuizIndex(nextIndex);
      say(`क्विज़ पूरा हुआ। आपने 3 में से ${updatedScore} सही किए। बहुत अच्छा प्रयास!`, "IDLE");
      setState("IDLE");
      return;
    }
    setQuizIndex(nextIndex);
    const next = quizQuestions[nextIndex];
    say(`${correct ? "बहुत अच्छा, सही जवाब।" : "कोई बात नहीं, फिर कोशिश करेंगे।"} अगला सवाल। ${next.question}`, "QUIZ");
  }

  function beginDictation() {
    setDictation("");
    setState("DICTATION");
    say("अपना homework answer बोलिए।", "DICTATION");
  }

  function saveDictation() {
    const clean = dictation.trim();
    if (!clean) return;
    const next = [...savedNotes, clean];
    setSavedNotes(next);
    localStorage.setItem("vaani-notes", JSON.stringify(next));
    say("आपका answer notes में save हो गया है।", "IDLE");
    setState("IDLE");
  }

  function readNotes() {
    if (!savedNotes.length) {
      say("अभी कोई notes save नहीं हैं। पहले answer लिखवाइए।");
      return;
    }
    say(`आपके notes हैं। ${savedNotes.join("। अगला note। ")}`);
  }

  function handleCommand(raw: string) {
    const text = normalize(raw);
    if (!text) return;
    if (text.includes("band karo") || text.includes("बंद करो") || text.includes("stop")) {
      say("फिर मिलेंगे!", "IDLE");
      setState("IDLE");
      return;
    }
    if (text.includes("help") || text.includes("मदद")) {
      setHelpOpen(true);
      say("आप बोल सकते हैं: Reflection of Light पढ़ाओ, Photosynthesis पढ़ाओ, Ohm's Law पढ़ाओ, Quiz लो या Answer लिखाओ।");
      return;
    }
    if (text.includes("quiz") || text.includes("क्विज")) { startQuiz(); return; }
    if (text.includes("answer likhao") || text.includes("लिखाओ") || text.includes("homework")) { beginDictation(); return; }
    if (text.includes("notes padho") || text.includes("नोट्स पढ़ो")) { readNotes(); return; }
    if (stateRef.current === "DICTATION") {
      if (yesWords.some((word) => text.includes(normalize(word)))) { saveDictation(); return; }
      if (noWords.some((word) => text.includes(normalize(word))) || text.includes("badlo")) {
        setDictation("");
        say("ठीक है, answer फिर से बोलिए।", "DICTATION");
        return;
      }
      setDictation((old) => old ? `${old} ${raw}` : raw);
      say(`मैंने लिखा: ${raw}। क्या यह सही है? हाँ या नहीं बोलिए।`, "DICTATION");
      return;
    }
    if (text.includes("ruko") || text.includes("रुको") || text.includes("pause")) {
      window.speechSynthesis?.pause();
      setState("LESSON");
      return;
    }
    if (text.includes("dobara") || text.includes("दोबारा") || text.includes("repeat")) { repeatLesson(); return; }
    if (text.includes("aage") || text.includes("आगे") || text.includes("next")) { nextLesson(); return; }
    if (text.includes("simple") || text.includes("आसान")) {
      if (activeLesson) say(activeLesson.example, "LESSON");
      return;
    }
    const lesson = findLesson(raw);
    if (lesson) {
      if (text.includes("kya hota") || text.includes("क्या होता")) {
        say(`${lesson.title} का मतलब है: ${lesson.explanation[0]} ${lesson.explanation[1]} क्या और समझाऊँ?`);
      } else {
        startLesson(lesson);
      }
      return;
    }
    say("यह सवाल अभी मेरे पास नहीं है। मैं तीन topic जानता हूँ: Reflection of Light, Photosynthesis और Ohm’s Law।");
    setFailures((count) => count + 1);
  }

  const activeQuestion = quizQuestions[quizIndex];

  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="brand-mark">व</div>
        <div>
          <p className="eyebrow">आपका voice learning साथी</p>
          <h1>VaaniSaathi</h1>
        </div>
        <span className={`connection ${offline ? "offline" : ""}`}>{offline ? "Offline" : "Ready"}</span>
      </header>

      <section className="welcome-card">
        <div className="welcome-icon"><BookOpen size={25} /></div>
        <div>
          <h2>नमस्ते! आज क्या सीखेंगे?</h2>
          <p>हिंदी या Hinglish में बोलिए। मैं आसान भाषा में समझाऊँगा।</p>
        </div>
      </section>

      <section className="speech-card" aria-live="polite">
        <div className="state-line">
          <span className={`state-dot ${state.toLowerCase()}`} />
          <span>{state === "LISTENING" ? "सुन रहा हूँ" : state === "SPEAKING" ? "बोल रहा हूँ" : state === "LESSON" ? "पाठ चल रहा है" : state === "QUIZ" ? "क्विज़" : state === "DICTATION" ? "लिख रहा हूँ" : "तैयार हूँ"}</span>
        </div>
        <p className="main-message">{message}</p>
        {heard && <p className="heard-text">आपने कहा: “{heard}”</p>}
        {state === "LESSON" && activeLesson && (
          <div className="lesson-progress">
            <span>{activeLesson.title}</span>
            <span>{lessonIndex + 1} / {activeLesson.explanation.length}</span>
          </div>
        )}
      </section>

      {state === "QUIZ" && activeQuestion && (
        <section className="tool-card">
          <h3>सवाल {quizIndex + 1} / 3</h3>
          <p>{activeQuestion.question}</p>
          <input value={quizAnswer} onChange={(event) => setQuizAnswer(event.target.value)} placeholder="अपना जवाब लिखें या बोलें" aria-label="Quiz answer" />
          <button className="primary small" onClick={() => checkQuiz(quizAnswer)}>जवाब जमा करें</button>
        </section>
      )}

      {state === "DICTATION" && (
        <section className="tool-card">
          <h3><NotebookPen size={18} /> आपका homework answer</h3>
          <textarea value={dictation} onChange={(event) => setDictation(event.target.value)} placeholder="यहाँ बोलकर या टाइप करके answer जोड़ें..." aria-label="Dictated homework answer" />
          <div className="button-row">
            <button className="primary small" onClick={saveDictation}>सही है, save करें</button>
            <button className="secondary small" onClick={() => setDictation("")}>दोबारा बोलें</button>
          </div>
        </section>
      )}

      {activeLesson && state === "LESSON" && (
        <section className="tool-card lesson-actions">
          <h3>{activeLesson.title}</h3>
          <div className="button-row">
            <button className="secondary small" onClick={repeatLesson}><RotateCcw size={16} /> दोबारा</button>
            <button className="primary small" onClick={nextLesson}><Play size={16} /> आगे</button>
            <button className="secondary small" onClick={() => say(activeLesson.example, "LESSON")}>उदाहरण</button>
          </div>
        </section>
      )}

      <section className="quick-actions">
        <h3>जल्दी शुरू करें</h3>
        <div className="topic-grid">
          {lessons.map((lesson) => (
            <button key={lesson.id} className="topic-button" onClick={() => startLesson(lesson)}>
              <BookOpen size={19} />
              <span>{lesson.title}{lesson.assessment === "formative" && <small className="topic-note">अभ्यास</small>}</span>
            </button>
          ))}
        </div>
        <div className="button-row">
          <button className="secondary action" onClick={startQuiz}>Quiz लो</button>
          <button className="secondary action" onClick={beginDictation}>Answer लिखाओ</button>
          <button className="secondary action" onClick={readNotes}>Notes पढ़ो</button>
        </div>
      </section>

      {micError && <div className="error-banner" role="alert">{micError}</div>}
      {failures >= 3 && <div className="hint-banner">थोड़ी शांत जगह पर जाएँ या Help दबाएँ।</div>}
      {offline && <div className="hint-banner">Internet नहीं है। Cached lessons उपलब्ध हो सकते हैं, लेकिन voice recognition offline काम न करे।</div>}

      <section className="mic-area">
        <button className={`mic-button ${state === "LISTENING" ? "listening" : ""}`} onClick={state === "LISTENING" ? stopSpeech : startListening} aria-label={state === "LISTENING" ? "Listening बंद करें" : "बोलने के लिए microphone शुरू करें"}>
          {state === "LISTENING" ? <MicOff size={34} /> : <Mic size={34} />}
        </button>
        <strong>{state === "LISTENING" ? "Sun raha hoon…" : "Boliye"}</strong>
        <span>Mic दबाकर अपना सवाल पूछें</span>
      </section>

      <footer className="footer-actions">
        <button onClick={() => setHelpOpen((open) => !open)} aria-label="Help खोलें"><HelpCircle size={18} /> Help</button>
        <button onClick={stopSpeech} aria-label="आवाज़ रोकें"><Pause size={18} /> आवाज़ रोकें</button>
      </footer>

      {helpOpen && (
        <div className="help-panel">
          <div className="help-heading"><h3>VaaniSaathi Help</h3><button onClick={() => setHelpOpen(false)} aria-label="Help बंद करें">×</button></div>
          <p>आप ये commands बोल सकते हैं:</p>
          <ul>
            <li>“Photosynthesis पढ़ाओ”</li>
            <li>“Ohm’s Law क्या होता है?”</li>
            <li>“Quiz लो”</li>
            <li>“Answer लिखाओ” और फिर अपना जवाब बोलें</li>
            <li>“Notes पढ़ो”, “दोबारा”, “आगे”, “बंद करो”</li>
          </ul>
          <p className="small-note">Voice recognition browser और internet पर निर्भर करता है। Lessons cache होने के बाद offline पढ़े जा सकते हैं।</p>
        </div>
      )}
    </main>
  );
}