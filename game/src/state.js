// state.js — the rules of the hunt: candle, score, streaks, hints, progression.
// Pure logic, no canvas: the same functions drive play, keyboard marks and tests.
import { ROOMS, SCORE, LIES_PER_ROOM } from "./config.js";
import { HARBOUR, BAKERY, LIBRARY } from "./scenes-a.js";
import { GREENHOUSE, STATION, CLOCKTOWER } from "./scenes-b.js";

export const SCENES = [HARBOUR, BAKERY, LIBRARY, GREENHOUSE, STATION, CLOCKTOWER];

export function createGame() {
  const g = {
    room: 0, phase: "title", paused: false,
    score: 0, roomStartScore: 0, totalFound: 0, unlocked: 1,
    found: new Set(), foundAt: new Map(), wrongMarks: [],
    candleLeft: ROOMS[0].candle, candleTotal: ROOMS[0].candle,
    streak: 0, bestStreak: 0, hintsUsed: 0, wrongClicks: 0,
    hintId: null, hintUntil: 0, time: 0, roomTime: 0,
    message: "Click a lie in either picture.", messageKind: "info",
    crosshair: { panel: 1, x: 295, y: 250, visible: false },
    clearBonus: 0, roomsCleared: 0,
  };
  return g;
}

export const sceneOf = (g) => SCENES[g.room];
export const remaining = (g) => LIES_PER_ROOM - g.found.size;
export const candleFrac = (g) => Math.max(0, g.candleLeft / g.candleTotal);

export function startRoom(g, room, keepScore = true) {
  g.room = room;
  if (!keepScore) { g.score = 0; g.totalFound = 0; g.roomsCleared = 0; g.unlocked = 1; }
  g.roomStartScore = g.score;
  g.found = new Set(); g.foundAt = new Map(); g.wrongMarks = [];
  g.candleTotal = ROOMS[room].candle; g.candleLeft = g.candleTotal;
  g.streak = 0; g.hintId = null; g.roomTime = 0; g.clearBonus = 0;
  g.phase = "play"; g.paused = false;
  g.message = `${ROOMS[room].name} — ${ROOMS[room].mood}`;
  g.messageKind = "info";
  return g;
}

export function tick(g, dt) {
  g.time += dt;
  if (g.phase !== "play" || g.paused) return null;
  g.roomTime += dt;
  g.candleLeft -= dt;
  if (g.candleLeft <= 0) {
    g.candleLeft = 0; g.phase = "out"; g.streak = 0;
    g.message = "The candle died with lies still hiding.";
    g.messageKind = "bad";
    return "out";
  }
  return null;
}

// A click (or keyboard mark) at panel-local x,y. Either panel counts: the honest
// picture and the lying picture both carry every lie's two addresses.
export function markAt(g, panel, x, y) {
  if (g.phase === "title") { startRoom(g, 0, false); return "start"; }
  if (g.phase !== "play" || g.paused) return null;
  const hit = sceneOf(g).diffs.find((diff) => {
    if (g.found.has(diff.id)) return false;
    const near = (px, py) => Math.hypot(x - px, y - py) <= diff.r;
    return near(diff.x, diff.y) || (diff.x2 !== undefined && near(diff.x2, diff.y2));
  });
  if (!hit) {
    g.wrongClicks++; g.streak = 0;
    g.candleLeft = Math.max(0, g.candleLeft - SCORE.wrongCandleSecs);
    g.wrongMarks.push({ panel, x, y, at: g.time });
    g.message = `Nothing there. The flame gutters: −${SCORE.wrongCandleSecs}s of candle.`;
    g.messageKind = "bad";
    if (g.candleLeft <= 0) { g.phase = "out"; return "out"; }
    return "wrong";
  }
  g.found.add(hit.id); g.foundAt.set(hit.id, g.time);
  g.totalFound++; g.streak++; g.bestStreak = Math.max(g.bestStreak, g.streak);
  const gained = SCORE.find + (g.streak - 1) * SCORE.streakBonus;
  g.score += gained;
  if (g.hintId === hit.id) g.hintId = null;
  g.message = `Found: ${hit.label}. +${gained}${g.streak > 1 ? ` (streak ×${g.streak})` : ""}`;
  g.messageKind = "good";
  if (g.found.size === LIES_PER_ROOM) {
    g.clearBonus = SCORE.roomClear + Math.round(g.candleLeft) * SCORE.candleBonusPerSec;
    g.score += g.clearBonus; g.roomsCleared++;
    g.unlocked = Math.max(g.unlocked, Math.min(ROOMS.length, g.room + 2));
    g.phase = g.room === ROOMS.length - 1 ? "won" : "clear";
    g.message = g.phase === "won"
      ? "Every lie found. The candle still burns."
      : `Room clear. +${g.clearBonus} (room + unburned candle).`;
    return g.phase;
  }
  return "found";
}

// A hint rings one unfound lie for a few seconds, bought with score and candle.
export function useHint(g) {
  if (g.phase !== "play" || g.paused) return null;
  const unfound = sceneOf(g).diffs.filter((diff) => !g.found.has(diff.id));
  if (!unfound.length) return null;
  const pick = unfound[Math.floor(Math.random() * unfound.length)];
  g.score = Math.max(0, g.score - SCORE.hintCost);
  g.candleLeft = Math.max(0, g.candleLeft - SCORE.hintCandleSecs);
  g.hintsUsed++; g.hintId = pick.id; g.hintUntil = g.time + 3;
  g.message = `Hint: a ${pick.kind} lie glows. −${SCORE.hintCost} score, −${SCORE.hintCandleSecs}s candle.`;
  g.messageKind = "hint";
  if (g.candleLeft <= 0) { g.phase = "out"; return "out"; }
  return pick;
}

export function advance(g) {
  if (g.phase === "clear") return startRoom(g, g.room + 1);
  if (g.phase === "out") { g.score = g.roomStartScore; return startRoom(g, g.room); }
  if (g.phase === "won") return startRoom(g, 0, false);
  return g;
}
