import React, { useEffect, useRef } from "react";
import { X, Volume2 } from "lucide-react";
export const asset = (path) => window.tikoMedia?.[path] ?? path;
// Bounds on the two original transparent sprite sheets.
const boxes = [
  [0, 0, 314],
  [319, 11, 294],
  [633, 0, 311],
  [948, 16, 303],
  [6, 326, 305],
  [314, 307, 319],
  [634, 325, 302],
  [953, 338, 290],
  [8, 639, 300],
  [324, 630, 292],
  [628, 632, 300],
  [938, 615, 308],
  [4, 947, 305],
  [311, 923, 327],
  [620, 926, 320],
  [939, 923, 315],
];
export function Fox() {
  return <Art i={18} size="100%" />;
}
export function Art({ i, size = 38 }) {
  const hero = i >= 18;
  const [x, y, b] = hero
    ? [
        [5, 0, 615],
        [651, 0, 610],
        [0, 625, 620],
        [642, 625, 620],
      ][i - 18]
    : boxes[i === 16 ? 11 : i === 17 ? 14 : i];
  const w = hero ? 1263 : 1254,
    h = hero ? 1246 : 1254;
  return (
    <span
      aria-hidden="true"
      className={`art ${hero ? "heroArt" : "relic"} item${i}`}
      style={{ width: size }}
    >
      <img
        alt=""
        draggable={false}
        src={asset(hero ? "/tiko.png" : "/sprites.png")}
        style={{
          width: (100 * w) / b + "%",
          height: (100 * h) / b + "%",
          left: (-100 * x) / b + "%",
          top: (-100 * y) / b + "%",
        }}
      />
    </span>
  );
}
const clips = new Map();
async function voice(id) {
  const page = Math.floor(id / 50);
  if (!clips.has(page)) {
    const request = window.tikoVoice
      ? Promise.resolve(window.tikoVoice[page])
      : fetch("/audio/" + page + ".json").then((r) => {
          if (!r.ok) throw Error(r.status);
          return r.json();
        });
    clips.set(page, request);
  }
  try {
    return "data:audio/mpeg;base64," + (await clips.get(page))[id % 50];
  } catch (e) {
    clips.delete(page);
    throw e;
  }
}
let speech,
  requestId = 0;
export function quiet() {
  requestId++;
  speech?.pause();
  delete document.documentElement.dataset.speaking;
}
export async function say(id, speed = 1) {
  quiet();
  if (id >= 5000) return;
  const key = requestId;
  try {
    const url = await voice(id);
    if (key !== requestId) return;
    speech = new Audio(url);
    speech.playbackRate = speed;
    speech.onplaying = () => {
      if (key === requestId) document.documentElement.dataset.speaking = "true";
    };
    speech.onended = speech.onerror = () => {
      if (key === requestId) delete document.documentElement.dataset.speaking;
    };
    await speech.play();
  } catch (e) {
    if (e.name !== "AbortError" && key === requestId)
      window.dispatchEvent(new Event("tikoAudioError"));
  }
}
export function Bar({ value, max }) {
  return (
    <div className="bar">
      <i style={{ width: Math.min(100, (value / max) * 100) + "%" }} />
    </div>
  );
}
export function effect(name) {
  if (document.documentElement.dataset.sound === "off") return;
  const a = new Audio(asset("/" + name + ".wav"));
  a.volume = name === "pop" ? 0.55 : 0.42;
  a.play().catch(() => {});
}
export function Speaker({ i }) {
  return (
    <button className="speaker" aria-label="მოსმენა" onClick={() => say(i)}>
      <Volume2 strokeWidth={2.8} />
    </button>
  );
}
export function Modal({ children, close }) {
  const ref = useRef();
  useEffect(() => {
    const el = ref.current;
    el.showModal();
    return () => el.close();
  }, []);
  return (
    <dialog
      ref={ref}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div className="inside">
        <button className="close" onClick={close} aria-label="დახურვა">
          <X strokeWidth={3} />
        </button>
        {children}
      </div>
    </dialog>
  );
}
export function Confetti() {
  return (
    <div className="confetti">
      {Array.from({ length: 38 }, (_, i) => (
        <i
          key={i}
          style={{
            left: ((i * 37) % 100) + "%",
            background: ["#00acee", "#ffc330", "#e95faa", "#7adb44", "#9562ff"][
              i % 5
            ],
            animationDelay: (i % 8) * 0.12 + "s",
            animationDuration: 1.4 + (i % 5) * 0.24 + "s",
          }}
        />
      ))}
    </div>
  );
}
