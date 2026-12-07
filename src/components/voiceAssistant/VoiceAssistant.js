import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
import StyleContext from "../../contexts/StyleContext";
import "./VoiceAssistant.scss";

// In-memory client cache so identical greetings never re-request /api/voice/welcome
const clientAudioCache = new Map();

function getVisitorNameFromUrl() {
  try {
    const params = new URLSearchParams(window.location.search);
    const raw = params.get("name") || "";
    return raw
      .replace(/[^a-zA-Z\s'-]/g, "")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 40);
  } catch {
    return "";
  }
}

export default function VoiceAssistant() {
  const { isDark } = useContext(StyleContext);
  const visitorName = useMemo(() => getVisitorNameFromUrl(), []);
  const cacheKey = visitorName.toLowerCase() || "__default__";

  const audioRef = useRef(null);
  const inFlightRef = useRef(null);
  const autoPlayedRef = useRef(false);
  const hasPlayedRef = useRef(false);
  const isLoadingRef = useRef(false);

  const [isExpanded, setIsExpanded] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth >= 768 : true
  );
  const [hasPlayedOnce, setHasPlayedOnce] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setIsExpanded(false);
      } else {
        setIsExpanded(true);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (autoPlayedRef.current) return;
    autoPlayedRef.current = true;

    // Pre-fetch audio immediately so first click/tap plays synchronously with zero delay
    fetchAudioUrl().catch(() => { });

    const timer = setTimeout(() => {
      if (!hasPlayedRef.current) {
        playWelcomeVoice(true);
      }
    }, 300);

    const unlockHandler = () => {
      if (hasPlayedRef.current) {
        window.removeEventListener("click", unlockHandler);
        window.removeEventListener("touchend", unlockHandler);
        window.removeEventListener("keydown", unlockHandler);
        return;
      }
      playWelcomeVoice(true);
    };
    window.addEventListener("click", unlockHandler);
    window.addEventListener("touchend", unlockHandler);
    window.addEventListener("keydown", unlockHandler);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("click", unlockHandler);
      window.removeEventListener("touchend", unlockHandler);
      window.removeEventListener("keydown", unlockHandler);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchAudioUrl = async () => {
    if (!visitorName) {
      clientAudioCache.set(cacheKey, "/welcome-default.wav");
      return "/welcome-default.wav";
    }
    if (clientAudioCache.has(cacheKey)) {
      return clientAudioCache.get(cacheKey);
    }
    if (inFlightRef.current) {
      return inFlightRef.current;
    }

    const requestPromise = (async () => {
      const response = await fetch("/api/voice/welcome", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: visitorName })
      });

      if (!response.ok) {
        let message = "Voice assistant is temporarily unavailable.";
        try {
          const errData = await response.json();
          if (errData?.error) message = errData.error;
        } catch {
          // ignore non-JSON error body
        }
        throw new Error(message);
      }

      const audioBlob = await response.blob();
      const objectUrl = URL.createObjectURL(audioBlob);
      clientAudioCache.set(cacheKey, objectUrl);
      return objectUrl;
    })();

    inFlightRef.current = requestPromise;
    try {
      return await requestPromise;
    } finally {
      inFlightRef.current = null;
    }
  };

  const playWelcomeVoice = async (isAutoAttempt = false) => {
    if (isLoadingRef.current) return;
    isLoadingRef.current = true;
    setErrorMsg("");
    setIsLoading(true);

    try {
      const audioUrl = clientAudioCache.has(cacheKey)
        ? clientAudioCache.get(cacheKey)
        : await fetchAudioUrl();

      if (audioRef.current) {
        audioRef.current.pause();
      }

      const audio = new Audio(audioUrl);
      audio.muted = isMuted;
      audioRef.current = audio;

      audio.onplay = () => {
        setIsPlaying(true);
        setHasPlayedOnce(true);
        hasPlayedRef.current = true;
      };
      audio.onended = () => setIsPlaying(false);
      audio.onerror = () => {
        setIsPlaying(false);
        setErrorMsg("Unable to play audio.");
      };

      await audio.play();
    } catch (err) {
      setIsPlaying(false);
      if (err?.name === "NotAllowedError") {
        if (!isAutoAttempt) {
          setErrorMsg("Tap Enable Voice to allow audio playback.");
        }
      } else {
        setErrorMsg(err?.message || "Voice assistant unavailable.");
      }
    } finally {
      isLoadingRef.current = false;
      setIsLoading(false);
    }
  };

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (audioRef.current) {
      audioRef.current.muted = nextMuted;
    }
  };

  const greetingPreview = visitorName
    ? `Hello ${visitorName}! Welcome to Arun Kumar Verma's Portfolio.`
    : "Hello sir! Welcome to Arun Kumar Verma's Portfolio.";

  const handleFabClick = () => {
    if (typeof window !== "undefined" && window.innerWidth < 768) {
      if (isPlaying) {
        handleToggleMute();
      } else {
        playWelcomeVoice(false);
      }
    } else {
      setIsExpanded(true);
    }
  };

  return (
    <aside
      className={`voice-assistant ${isDark ? "dark-voice" : "light-voice"} ${isExpanded ? "expanded" : "collapsed"
        }`}
      aria-label="AI Voice Welcome Assistant"
    >
      {!isExpanded ? (
        <button
          type="button"
          className={`voice-fab ${isPlaying && !isMuted ? "speaking" : ""}`}
          onClick={handleFabClick}
          disabled={isLoading}
          title={
            errorMsg ||
            (isPlaying
              ? isMuted
                ? "Unmute AI Voice Welcome"
                : "Mute AI Voice Welcome"
              : hasPlayedOnce
                ? "Replay AI Voice Welcome"
                : "Play AI Voice Welcome")
          }
          aria-label="AI Voice Welcome"
        >
          <i
            className={`fas ${isLoading
              ? "fa-spinner fa-spin"
              : isPlaying && isMuted
                ? "fa-volume-mute"
                : "fa-microphone-alt"
              }`}
          ></i>
          {isPlaying && !isMuted && <span className="fab-pulse" aria-hidden="true" />}
        </button>
      ) : (
        <div className="voice-card">
          <div className="voice-header">
            <div className="voice-title-group">
              <span className="voice-badge-dot" aria-hidden="true" />
              <span className="voice-title">AI Voice Welcome</span>
            </div>
            <button
              type="button"
              className="voice-minimize-btn"
              onClick={() => setIsExpanded(false)}
              title="Minimize"
              aria-label="Minimize AI Voice Assistant"
            >
              <i className="fas fa-chevron-down"></i>
            </button>
          </div>

          <p className="voice-subtitle">{greetingPreview}</p>

          <div className={`voice-waveform ${isPlaying && !isMuted ? "active" : ""}`} aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>

          {errorMsg && (
            <p className="voice-error" role="status">
              {errorMsg}
            </p>
          )}

          <div className="voice-controls">
            {!hasPlayedOnce ? (
              <button
                type="button"
                className="voice-btn voice-btn-primary"
                onClick={() => playWelcomeVoice(false)}
                disabled={isLoading}
              >
                <i className={`fas ${isLoading ? "fa-spinner fa-spin" : "fa-volume-up"}`}></i>
                <span>{isLoading ? "Loading..." : "Enable Voice"}</span>
              </button>
            ) : (
              <button
                type="button"
                className="voice-btn voice-btn-primary"
                onClick={() => playWelcomeVoice(false)}
                disabled={isLoading}
                title="Replay welcome message"
              >
                <i className={`fas ${isLoading ? "fa-spinner fa-spin" : "fa-redo-alt"}`}></i>
                <span>{isLoading ? "Loading..." : "Replay"}</span>
              </button>
            )}

            <button
              type="button"
              className={`voice-btn voice-btn-icon ${isMuted ? "muted" : ""}`}
              onClick={handleToggleMute}
              title={isMuted ? "Unmute" : "Mute"}
              aria-label={isMuted ? "Unmute voice" : "Mute voice"}
            >
              <i className={`fas ${isMuted ? "fa-volume-mute" : "fa-volume-up"}`}></i>
            </button>
          </div>
        </div>
      )}
    </aside>
  );
}
