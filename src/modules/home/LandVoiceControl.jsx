// LandVoiceControl.jsx
import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { FaMicrophone, FaMicrophoneSlash, FaRobot } from "react-icons/fa";
import { motion } from "framer-motion";
import i18n from "../../i18n"; 
import "./LandVoiceControl.css";

const API_ENDPOINT = "/land-voice-command"; // Backend FastAPI endpoint

const LandVoiceControl = () => {
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [isSupported, setIsSupported] = useState(true);
  const [showWakeWord, setShowWakeWord] = useState(false);
  const [isActive, setIsActive] = useState(false);

  const navigate = useNavigate();
  const recognitionRef = useRef(null);
  const commandRecognitionRef = useRef(null);
  const wakeRestartTimerRef = useRef(null);

  useEffect(() => {
    if (!("webkitSpeechRecognition" in window) && !("SpeechRecognition" in window)) {
      setIsSupported(false);
      return;
    }
    initializeWakeWordDetection();

    return () => {
      clearTimeout(wakeRestartTimerRef.current);
      safeStop(recognitionRef.current);
      safeStop(commandRecognitionRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /***********************
   * Safe start/stop helpers
   ***********************/
  const safeStart = (rec) => {
    if (!rec) return;
    try {
      rec.start();
    } catch (e) {
      if (e.name !== "InvalidStateError") console.error("Recognition start error:", e);
    }
  };

  const safeStop = (rec) => {
    if (!rec) return;
    try {
      rec.onresult = null;
      rec.onerror = null;
      rec.onend = null;
      rec.stop();
    } catch (e) {
      // ignore already stopped
    }
  };

  const initializeWakeWordDetection = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();

    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = "en-US";

    recognition.onresult = (event) => {
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i];
        const text = result[0].transcript.toLowerCase().trim();
        if (result.isFinal) {
          if (text.includes("hey nov") || text.includes("hello nov") || text.includes("hi nov")) {
            setShowWakeWord(true);
            setIsActive(true);

            wakeRestartTimerRef.current = setTimeout(() => {
              setShowWakeWord(false);
              startCommandListening();
            }, 700);
          }
        }
      }
    };

    recognition.onerror = (event) => {
      console.warn("Wake word error:", event.error);
      if (event.error === "not-allowed" || event.error === "permission-denied") {
        alert("Microphone access denied. Please allow microphone permission and reload the page.");
      }
      if (event.error === "no-speech" || event.error === "network") {
        safeStop(recognition);
        setTimeout(() => safeStart(recognition), 300);
      }
    };

    recognition.onend = () => {
      if (!commandRecognitionRef.current) {
        setTimeout(() => safeStart(recognition), 300);
      }
    };

    safeStart(recognition);
    recognitionRef.current = recognition;
  };

  /***********************
   * Command listening
   ***********************/
  const startCommandListening = () => {
    if (!("webkitSpeechRecognition" in window) && !("SpeechRecognition" in window)) return;
    if (!recognitionRef.current) return;

    safeStop(recognitionRef.current);

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const commandRecognition = new SpeechRecognition();

    commandRecognition.continuous = false;
    commandRecognition.interimResults = false;
    commandRecognition.lang = "en-US";

    setListening(true);
    setTranscript("");
    setIsActive(true);

    commandRecognition.onresult = (event) => {
      const text = event.results[0][0].transcript;
      setTranscript(text);
      processVoiceCommand(text);
    };

    commandRecognition.onerror = (event) => {
      console.error("Command listening error:", event.error);
      speak("Sorry, I couldn't hear that. Try again.");
      cleanupAfterCommand();
    };

    commandRecognition.onend = () => {
      cleanupAfterCommand();
    };

    safeStart(commandRecognition);
    commandRecognitionRef.current = commandRecognition;
  };

  const cleanupAfterCommand = () => {
    setListening(false);
    setIsActive(false);
    safeStop(commandRecognitionRef.current);
    commandRecognitionRef.current = null;

    setTimeout(() => {
      if (recognitionRef.current) safeStart(recognitionRef.current);
      else initializeWakeWordDetection();
    }, 250);
  };

  const startManualListening = () => {
    if (commandRecognitionRef.current) return;
    setShowWakeWord(false);
    startCommandListening();
  };

  /***********************
   * Process voice command
   ***********************/
  const processVoiceCommand = async (command) => {
    const cmd = command.toLowerCase().trim();

    // LANGUAGE MATCH
    const langMatch = cmd.match(/\b(english|hindi|tamil|telugu|malayalam|kannada)\b/);
    if (langMatch) {
      const lang = langMatch[1];
      const map = { english: "en", hindi: "hi", tamil: "ta", telugu: "te", malayalam: "ml", kannada: "kn" };
      const code = map[lang];
      if (code) {
        i18n.changeLanguage(code);
        speak(`${lang.charAt(0).toUpperCase() + lang.slice(1)} language selected`);
        cleanupAfterCommand();
        return;
      }
    }

    if (/\b(change|switch|set).*language\b/.test(cmd) && !langMatch) {
      speak("Which language would you like? Say for example, 'change language to Hindi'.");
      cleanupAfterCommand();
      return;
    }
    // local fallback map (merged)
    const commandsMap = {
      // landing nav
      "home": "/", "go home": "/", "main page": "/", "landing": "/",
      "features": "/features", "what you offer": "/features",
      "courses": "/courses", "our courses": "/courses", "open courses": "/courses","open scores": "/courses","scores": "/courses","sports": "/courses",
      "pricing": "/pricing", "plans": "/pricing", "rising": "/pricing",
      "testimonials": "/testimonials",
      "faq": "/faqs", "faqs": "/faqs", "questions": "/faqs",
      "contact": "/contact", "contact us": "/contact",
      "course details": "/course-details",
      "demo": "/free-demo", "free demo": "/free-demo",
      "download app": "/app-download", "mobile app": "/app-download",
      "how it works": "/how-it-works",
      "chat": "/chat", "chatbot": "/chat", "help": "/chat","chart": "/chat","chartbot": "/chat","chartboat": "/chat",
      // auth
      "login": "/login", "sign in": "/login",
      "signup": "/signup", "sign up": "/signup", "register": "/signup",
      "forgot password": "/forgot-password", "reset password": "/forgot-password",
      "logout": "/logout"
    };
     // Check local map first
    const match = Object.keys(commandsMap).find(key => cmd.includes(key));
    if (match) {
      const path = commandsMap[match];
      speak(`Opening ${match}`);
      navigate(path);
      cleanupAfterCommand();
      return;
    }

    // Backend request
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 2500);

      const res = await fetch(API_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ command: cmd }),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (res.ok) {
        const json = await res.json();
        if (json.success && json.action === "navigate" && json.path) {
          speak(json.message || `Opening ${json.path}`);
          navigate(json.path);
          cleanupAfterCommand();
          return;
        }
        if (json.success && json.action === "language_change" && json.language_code) {
          i18n.changeLanguage(json.language_code);
          speak(json.message);
          cleanupAfterCommand();
          return;
        }
        if (json.success && json.action === "help") {
          speak(json.message || "Try saying, 'Hey Nov open courses', or 'Hey Nov login'.");
          cleanupAfterCommand();
          return;
        }
      }
    } catch (err) {
      // fallback silently
    }

    speak(`I heard: "${command}". Try saying, 'Hey Nov open courses' or 'Hey Nov pricing'.`);
    cleanupAfterCommand();
  };

  /***********************
   * Text-to-Speech
   ***********************/
  const speak = (text) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.95;
      utterance.pitch = 1;
      utterance.volume = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  if (!isSupported) return null;

  return (
    <div className="voice-control-container">
      {showWakeWord && (
        <div className="wake-word-indicator">
          <FaRobot size={16} />
          <span>Hey Nov — listening...</span>
        </div>
      )}

     <button
  onClick={startManualListening}
  className="mic-btn"
  title="Voice Assistant"
  style={{
    width: "40px",
    height: "40px",
    borderRadius: "20px",
    border: "1px solid #d7d8daff",
    background: listening ? "#ffdde1" : "#ffffff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    transition: "all 0.3s ease",
  }}
>
  <i
    className={`bi ${listening ? "bi-mic-fill" : "bi-mic"}`}
    style={{
      fontSize: "1.3rem",
      color: listening ? "#f96e6eff" : "#0b0b0bff",
    }}
  ></i>
</button>

      {listening && (
        <div className="voice-listening-indicator">
          <div className="pulse-ring" />
          Listening...
        </div>
      )}

      {transcript && (
        <div className="voice-transcript">
          <strong>You said:</strong> "{transcript}"
        </div>
      )}
    </div>
  );
};

export default LandVoiceControl;
