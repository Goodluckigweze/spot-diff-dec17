// input.js — mouse and keyboard, both first-class: click either picture, or
// drive the crosshair with arrows/WASD and mark with Enter/Space.
import { PANEL, ROOMS } from "./config.js";
import { markAt, useHint, advance, startRoom } from "./state.js";
import { HINT_BTN, NEXT_BTN } from "./render.js";
import { sounds } from "./audio.js";

const inside = (x, y, r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;

function react(g, event) {
  if (event === "found") sounds.found(g.streak);
  else if (event === "wrong") sounds.wrong();
  else if (event === "clear" || event === "won") sounds.clear();
  else if (event === "out") sounds.out();
}

export function attachInput(canvas, g) {
  const toGame = (event) => {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) / rect.width) * canvas.width,
      y: ((event.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  canvas.addEventListener("pointerdown", (event) => {
    sounds.unlock();
    const { x, y } = toGame(event);
    if (g.paused) { g.paused = false; return; }
    if (g.phase !== "play") {
      if (inside(x, y, NEXT_BTN) || g.phase === "title") { advance(g); if (g.phase === "title") markAt(g, 0, 0, 0); }
      return;
    }
    if (inside(x, y, HINT_BTN)) { react(g, useHint(g) ? "hint" : null); sounds.hint(); return; }
    // room dots jump to any unlocked room
    for (let i = 0; i < ROOMS.length; i++) {
      if (Math.hypot(x - (1052 + i * 36), y - 150) <= 15 && i < g.unlocked) {
        startRoom(g, i); return;
      }
    }
    for (const panel of [0, 1]) {
      const px = panel === 0 ? PANEL.leftX : PANEL.rightX;
      if (x >= px && x <= px + PANEL.w && y >= PANEL.y && y <= PANEL.y + PANEL.h) {
        g.crosshair = { panel, x: x - px, y: y - PANEL.y, visible: false };
        react(g, markAt(g, panel, x - px, y - PANEL.y));
        return;
      }
    }
  });

  window.addEventListener("keydown", (event) => {
    const key = event.key.toLowerCase();
    sounds.unlock();
    if (["arrowup", "arrowdown", "arrowleft", "arrowright", " "].includes(key)) event.preventDefault();
    if (key === "p") { if (g.phase === "play") g.paused = !g.paused; return; }
    if (g.phase !== "play") {
      if (key === "enter" || key === " ") { if (g.phase === "title") markAt(g, 0, 0, 0); else advance(g); }
      return;
    }
    if (g.paused) return;
    if (key === "h") { if (useHint(g)) sounds.hint(); return; }
    if (key === "r") { g.score = g.roomStartScore; startRoom(g, g.room); return; }
    if (/^[1-6]$/.test(key) && Number(key) <= g.unlocked) { startRoom(g, Number(key) - 1); return; }
    const step = event.shiftKey ? 42 : 16;
    const c = g.crosshair;
    if (key === "arrowleft" || key === "a") { c.x -= step; c.visible = true; }
    else if (key === "arrowright" || key === "d") { c.x += step; c.visible = true; }
    else if (key === "arrowup" || key === "w") { c.y -= step; c.visible = true; }
    else if (key === "arrowdown" || key === "s") { c.y += step; c.visible = true; }
    else if (key === "tab") { c.panel = 1 - c.panel; c.visible = true; event.preventDefault(); }
    else if (key === "enter" || key === " ") {
      c.visible = true;
      react(g, markAt(g, c.panel, c.x, c.y));
      return;
    } else return;
    c.x = Math.max(8, Math.min(PANEL.w - 8, c.x));
    c.y = Math.max(8, Math.min(PANEL.h - 8, c.y));
  });
}
