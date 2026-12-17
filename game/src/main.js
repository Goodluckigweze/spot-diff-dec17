// main.js — boot: one canvas, one clock, the candle ticking in real time.
import { createGame, tick } from "./state.js";
import { render } from "./render.js";
import { attachInput } from "./input.js";
import { stagedGame } from "./shots.js";
import { sounds } from "./audio.js";

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const shot = new URLSearchParams(location.search).get("shot");
const game = (shot && stagedGame(shot)) || createGame();

attachInput(canvas, game);

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  const event = tick(game, shot ? 0 : dt); // staged shots hold their candle still
  if (event === "out") sounds.out();
  render(ctx, game);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
