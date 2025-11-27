// KnowledgeMap.jsx
import React, { useEffect, useRef, useState } from "react";
import LanguageSelector from "./LanguageSelector";
import Sidebar from "./Sidebar";
import { concepts } from "../data/concepts";
import "./KnowledgeMap.css";

const LS_PROGRESS = "ke_progress_v2";
const LS_XP = "ke_xp_v2";
const LS_BADGES = "ke_badges_v2";
const LS_LANG = "ke_lang_v2";
const LS_INTRO = "ke_intro_seen_v1";

export default function KnowledgeMap() {
  // core state
  const [language, setLanguage] = useState(() => localStorage.getItem(LS_LANG) || "Python");
  const [selected, setSelected] = useState(null);
  const [progress, setProgress] = useState(() => JSON.parse(localStorage.getItem(LS_PROGRESS)) || {});
  const [xp, setXp] = useState(() => Number(localStorage.getItem(LS_XP)) || 0);
  const [badges, setBadges] = useState(() => JSON.parse(localStorage.getItem(LS_BADGES)) || []);
  const [toast, setToast] = useState(null);
  const [achievement, setAchievement] = useState(null);
  const [introVisible, setIntroVisible] = useState(() => !localStorage.getItem(LS_INTRO));
  const [showHints, setShowHints] = useState(true);

  // zoom & drag state
  const mapRef = useRef(null);
  const containerRef = useRef(null);
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const dragRef = useRef({ dragging: false, startX: 0, startY: 0, origX: 0, origY: 0 });

  // confetti canvas
  const confettiRef = useRef(null);
  const animationRef = useRef(null);
  const particlesRef = useRef([]);

  // audio context for sound fx
  const audioCtxRef = useRef(null);

  useEffect(() => {
    localStorage.setItem(LS_PROGRESS, JSON.stringify(progress));
  }, [progress]);
  useEffect(() => {
    localStorage.setItem(LS_XP, String(xp));
  }, [xp]);
  useEffect(() => {
    localStorage.setItem(LS_BADGES, JSON.stringify(badges));
  }, [badges]);
  useEffect(() => {
    localStorage.setItem(LS_LANG, language);
  }, [language]);

  // simple audio utilities (WebAudio oscillator beeps)
  function ensureAudio() {
    if (!audioCtxRef.current) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      audioCtxRef.current = new Ctx();
    }
    return audioCtxRef.current;
  }
  function playBeep(frequency = 600, length = 0.12) {
    try {
      const ctx = ensureAudio();
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = "sine";
      o.frequency.value = frequency;
      g.gain.setValueAtTime(0.0001, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.2, ctx.currentTime + 0.01);
      o.connect(g);
      g.connect(ctx.destination);
      o.start();
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + length);
      o.stop(ctx.currentTime + length + 0.02);
    } catch (e) {
      // ignore autoplay restrictions or unavailable audio
    }
  }

  // confetti engine (lightweight)
  function spawnConfetti(x = window.innerWidth / 2, y = 200) {
    const canvas = confettiRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const particles = particlesRef.current;
    const count = 80;
    for (let i = 0; i < count; i++) {
      particles.push({
        x,
        y,
        vx: (Math.random() - 0.5) * 8,
        vy: -Math.random() * 7 - 1,
        size: Math.random() * 6 + 4,
        ttl: 80 + Math.random() * 40,
        color: ["#00fff0", "#ff6b6b", "#ffd166", "#9b5de5", "#4ade80"][Math.floor(Math.random() * 5)],
        rotation: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.2,
      });
    }
    if (!animationRef.current) runConfettiLoop();
  }

  function runConfettiLoop() {
    const canvas = confettiRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const particles = particlesRef.current;

    function frame() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.vy += 0.18; // gravity
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.vr;
        p.ttl--;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
        ctx.restore();
        if (p.ttl <= 0 || p.y > canvas.height + 30) particles.splice(i, 1);
      }
      if (particles.length > 0) {
        animationRef.current = requestAnimationFrame(frame);
      } else {
        cancelAnimationFrame(animationRef.current);
        animationRef.current = null;
      }
    }
    frame();
  }

  // handle resizing for confetti canvas
  useEffect(() => {
    const canvas = confettiRef.current;
    function size() {
      if (!canvas) return;
      canvas.width = (containerRef.current?.clientWidth) || window.innerWidth;
      canvas.height = (containerRef.current?.clientHeight) || window.innerHeight;
    }
    size();
    window.addEventListener("resize", size);
    return () => window.removeEventListener("resize", size);
  }, []);

  // keys & positions
  const keys = Object.keys(concepts[language] || {});
  const gridPositions = keys.map((_, i) => ({
    top: 110 + Math.floor(i / 3) * 180,
    left: 140 + (i % 3) * 260,
  }));

  // progress helpers
  function isUnlocked(index) {
    if (index === 0) return true;
    return !!progress[keys[index - 1]];
  }

  function giveBadgeIfNeeded(doneCount) {
    if (doneCount === 3 && !badges.includes("Starter")) awardBadge("Starter");
    if (doneCount === 6 && !badges.includes("Intermediate")) awardBadge("Intermediate");
    if (doneCount === keys.length && !badges.includes("Master")) awardBadge("Master");
  }

  function awardBadge(name) {
    setBadges((b) => {
      if (b.includes(name)) return b;
      playBeep(880, 0.16);
      setAchievement(name);
      setTimeout(() => setAchievement(null), 3000);
      return [...b, name];
    });
  }

  function completeNode(key, position) {
    if (progress[key]) return;
    const newProg = { ...progress, [key]: true };
    setProgress(newProg);
    setXp((p) => {
      const next = p + 50;
      // spawn confetti & sound
      playBeep(1200, 0.08);
      playBeep(700, 0.14);
      const clientX = (position?.x) || (containerRef.current?.clientWidth / 2);
      const clientY = (position?.y) || 200;
      spawnConfetti(clientX, clientY - 50);
      return next;
    });
    const doneCount = Object.keys(newProg).length;
    giveBadgeIfNeeded(doneCount);
    setToast("+50 XP");
    setTimeout(() => setToast(null), 1800);
  }

  function handleNodeClick(i, key, evt) {
    const unlocked = isUnlocked(i);
    if (!unlocked) {
      playBeep(240, 0.08);
      setToast("Unlock previous node first");
      setTimeout(() => setToast(null), 1400);
      return;
    }
    const rect = containerRef.current?.getBoundingClientRect();
    const pos = rect ? { x: evt.clientX - rect.left, y: evt.clientY - rect.top } : null;
    setSelected({ key, content: concepts[language][key], index: i, clickPos: pos });
  }

  function resetProgress() {
    if (window.confirm("Reset your progress?")) {
      setProgress({});
      setXp(0);
      setBadges([]);
      setSelected(null);
      setToast("Progress reset");
      setTimeout(() => setToast(null), 1500);
    }
  }

  // zoom & drag handlers
  useEffect(() => {
    const el = mapRef.current;
    if (!el) return;
    function onWheel(e) {
      if (e.ctrlKey || e.metaKey || e.shiftKey) {
        e.preventDefault();
        const delta = -e.deltaY * 0.0015;
        setScale((s) => Math.max(0.6, Math.min(2.2, +(s + delta).toFixed(3))));
      }
    }
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  function onMouseDown(e) {
    dragRef.current.dragging = true;
    dragRef.current.startX = e.clientX;
    dragRef.current.startY = e.clientY;
    dragRef.current.origX = offset.x;
    dragRef.current.origY = offset.y;
    document.body.style.cursor = "grabbing";
  }
  function onMouseMove(e) {
    if (!dragRef.current.dragging) return;
    const dx = (e.clientX - dragRef.current.startX);
    const dy = (e.clientY - dragRef.current.startY);
    setOffset({
      x: dragRef.current.origX + dx,
      y: dragRef.current.origY + dy,
    });
  }
  function onMouseUp() {
    dragRef.current.dragging = false;
    document.body.style.cursor = "";
  }

  useEffect(() => {
    window.addEventListener("mouseup", onMouseUp);
    window.addEventListener("mousemove", onMouseMove);
    return () => {
      window.removeEventListener("mouseup", onMouseUp);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  // helper: map position transform style
  const mapStyle = {
    transform: `translate(${offset.x}px, ${offset.y}px) scale(${scale})`,
    transformOrigin: "0 0",
  };

  // mini progress cards
  const completedCount = Object.keys(progress).length;
  const percent = keys.length ? Math.round((completedCount / keys.length) * 100) : 0;

  // intro seen
  function dismissIntro() {
    setIntroVisible(false);
    localStorage.setItem(LS_INTRO, "1");
    playBeep(880, 0.1);
  }

  // small hint toggle
  function toggleHints() {
    setShowHints((s) => !s);
    playBeep(600, 0.06);
  }

  return (
    <div className="km-page">
      {/* confetti canvas */}
      <div className="km-topbar">
        <div className="left-controls">
          <LanguageSelector language={language} setLanguage={setLanguage} />
          <button className="control-btn" onClick={() => { setScale(1); setOffset({ x: 0, y: 0 }); playBeep(600, 0.06); }}>
            Reset View
          </button>
          <button className="control-btn" onClick={toggleHints}>
            {showHints ? "Hints: On" : "Hints: Off"}
          </button>
        </div>
        <div className="right-controls">
          <div className="xp-pill">XP: <strong>{xp}</strong></div>
          <button className="reset-btn small" onClick={resetProgress}>Reset</button>
        </div>
      </div>

      {introVisible && (
        <div className="intro-overlay">
          <div className="intro-card">
            <h2>Welcome to your Knowledge Adventure 🚀</h2>
            <p>Explore nodes, complete topics to earn XP, badges and unlock the whole map. Zoom with <em>Ctrl + Mouse Wheel</em> and drag the map by clicking the canvas.</p>
            <div className="intro-actions">
              <button className="btn primary" onClick={dismissIntro}>Let's go!</button>
              <button className="btn ghost" onClick={() => { localStorage.setItem(LS_INTRO, "1"); setIntroVisible(false); }}>Skip</button>
            </div>
          </div>
        </div>
      )}

      <div className="toast-wrap">{toast && <div className="toast">{toast}</div>}</div>
      {achievement && <div className="badge-notify">🏆 Badge: <strong>{achievement}</strong></div>}

      <div className="km-body" ref={containerRef}>
        <canvas className="confetti-canvas" ref={confettiRef} />

        <div
          className="map-wrapper"
          onMouseDown={(e) => { if (e.button === 0) onMouseDown(e); }}
        >
          <div
            className="map-canvas-viewport"
            ref={mapRef}
            style={mapStyle}
          >
            {/* glowing background grid */}
            <div className="map-grid" />

            {/* connection SVG (positioned within transformed container) */}
            <svg className="connections-svg" width="100%" height="100%">
              {keys.map((_, i) => {
                if (i === 0) return null;
                const a = gridPositions[i - 1];
                const b = gridPositions[i];
                // only draw if same row (simple connectivity)
                if (Math.floor((i - 1) / 3) !== Math.floor(i / 3)) return null;
                return (
                  <line
                    key={"ln" + i}
                    x1={a.left + 130}
                    y1={a.top + 40}
                    x2={b.left}
                    y2={b.top + 40}
                    stroke={progress[keys[i - 1]] ? "#58f9ff" : "#47636b"}
                    strokeWidth={progress[keys[i - 1]] ? 4 : 2}
                    className={progress[keys[i - 1]] ? "conn-glow" : "conn-dim"}
                  />
                );
              })}
            </svg>

            {/* nodes */}
            {keys.map((key, i) => {
              const unlocked = isUnlocked(i);
              const completed = !!progress[key];
              const pos = gridPositions[i];
              const nodeClass = `node ${completed ? "completed" : unlocked ? "unlocked" : "locked"}`;
              return (
                <div
                  key={key}
                  className={nodeClass}
                  style={{ top: pos.top, left: pos.left }}
                  onClick={(evt) => handleNodeClick(i, key, evt)}
                  onDoubleClick={() => {
                    // quick complete for dev / demo - only if unlocked
                    if (isUnlocked(i)) completeNode(key);
                  }}
                  title={showHints && !unlocked ? `Locked: complete previous node "${keys[i - 1]}"` : concepts[language][key].title}
                >
                  <div className="node-title">{concepts[language][key].title}</div>
                  {showHints && <div className="node-hint">{concepts[language][key].short || ""}</div>}
                  {completed && <div className="node-check">✓</div>}
                </div>
              );
            })}

          </div>
        </div>

        {/* Sidebar / Controls area */}
        <div className="right-panel">
          <Sidebar
            selected={selected}
            onComplete={() => {
              if (!selected) return;
              completeNode(selected.key, selected.clickPos);
              setSelected(null);
            }}
            xp={xp}
            badges={badges}
            onClose={() => setSelected(null)}
          />

          {/* Mini progress cards */}
          <div className="progress-cards">
            <div className="progress-card">
              <h4>Progress</h4>
              <div className="progress-bar-outer">
                <div className="progress-bar-inner" style={{ width: `${percent}%` }} />
              </div>
              <div className="progress-meta">{completedCount} / {keys.length} complete • {percent}%</div>
            </div>

            <div className="small-cards">
              <div className="small-card">
                <div className="sc-title">Badges</div>
                <div className="sc-content">
                  {badges.length ? badges.map((b, idx) => <span key={b} className={"badge-pill " + (b.toLowerCase())}>{b}</span>) : <em>No badges yet</em>}
                </div>
              </div>
              <div className="small-card">
                <div className="sc-title">XP</div>
                <div className="sc-content large">{xp}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* small credits / instructions */}
      
    </div>
  );
}
