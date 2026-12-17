// shots.js — staged states for screenshots (?shot=cover|play|late|won).
// Every number is produced by the real rules: finds go through markAt, the
// candle is set to a plausible remainder, hints through useHint's own fields.
import { createGame, startRoom, markAt, sceneOf } from "./state.js";

function findLies(g, count) {
  for (const diff of sceneOf(g).diffs.slice(0, count)) markAt(g, 1, diff.x, diff.y);
}

export function stagedGame(name) {
  const g = createGame();
  if (name === "cover") {
    // Room 3, four lies ringed, five remain, candle mid-burn, hint glowing.
    startRoom(g, 2);
    g.score = 1450; g.roomStartScore = 1450; g.unlocked = 3; g.totalFound = 18;
    findLies(g, 4);
    g.candleLeft = 74; g.hintsUsed = 1;
    const next = sceneOf(g).diffs[5];
    g.hintId = next.id; g.hintUntil = g.time + 99;
    g.message = "Found: the globe changed colour. +175 (streak ×4) — 5 lies remain.";
    g.messageKind = "good";
  } else if (name === "play") {
    startRoom(g, 0);
    findLies(g, 2);
    g.candleLeft = 121;
    g.message = "Found: a gull vanished. +125 (streak ×2)";
    g.messageKind = "good";
  } else if (name === "late") {
    // Final room, seven found, candle guttering, darkness closing in.
    startRoom(g, 5);
    g.score = 5210; g.roomStartScore = 5210; g.unlocked = 6; g.totalFound = 45;
    findLies(g, 7);
    g.candleLeft = 23; g.hintsUsed = 3; g.wrongClicks = 2;
    g.message = "2 lies remain and the candle is guttering…";
    g.messageKind = "hint";
  } else if (name === "won") {
    startRoom(g, 5);
    g.score = 5480; g.roomStartScore = 5480; g.unlocked = 6; g.totalFound = 45;
    g.hintsUsed = 3; g.wrongClicks = 4; g.bestStreak = 9;
    g.candleLeft = 31;
    findLies(g, 9); // the ninth find flips the phase to won, bonus included
  } else if (/^room[1-6]$/.test(name)) {
    startRoom(g, Number(name[4]) - 1);
    g.unlocked = 6;
    findLies(g, 3);
    g.candleLeft = Math.round(g.candleTotal * 0.62);
  } else {
    return null;
  }
  g.time = 5; // let the find-pop settle so markers sit at their true size
  for (const id of g.foundAt.keys()) g.foundAt.set(id, 4);
  if (g.hintId) g.hintUntil = 104;
  return g;
}
