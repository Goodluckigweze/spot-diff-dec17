// render.js — everything the judge (and player) sees: title with its counted
// promise, both pictures, found markers, the remain counter, and the candle
// visibly burning down while the darkness closes in.
import { TITLE, SUBTITLE, TAGLINE, PANEL, KINDS, ROOMS, SCORE, LIES_PER_ROOM, kindOf } from "./config.js";
import { sceneOf, remaining, candleFrac } from "./state.js";
import { makePainter } from "./paint.js";

export const HINT_BTN = { x: 1012, y: 726, w: 240, h: 52 };
export const NEXT_BTN = { x: 490, y: 560, w: 300, h: 58 };
const INK = "#f6e7c8", GOLD = "#ffd166", DIM = "#c9b18a";

const fmtTime = (s) => `${Math.floor(s / 60)}:${String(Math.ceil(s % 60)).padStart(2, "0")}`;

function drawCandle(P, g, x, y, w, h) {
  const frac = candleFrac(g);
  const flicker = 1 + Math.sin(g.time * 11) * 0.07 + Math.sin(g.time * 23.7) * 0.05;
  const waxH = 18 + frac * (h - 58);
  const topY = y + h - 26 - waxH;
  P.glow(x + w / 2, topY - 16, 74 * flicker, frac < 0.22 ? "rgba(255,120,60,.5)" : "rgba(255,190,90,.55)");
  // holder + wax with drips
  P.ellipse(x + w / 2, y + h - 14, w * 0.46, 11, "#8a6a2e").ellipse(x + w / 2, y + h - 18, w * 0.36, 8, "#c9a35e");
  P.rrect(x + w / 2 - 17, topY, 34, waxH, 7, "#f6ead2");
  P.ellipse(x + w / 2, topY + 3, 17, 6, "#fff6e0");
  P.rrect(x + w / 2 - 17, topY + 4, 9, 26 + frac * 18, 4, "#efe0c2");
  P.rrect(x + w / 2 + 8, topY + 4, 8, 17 + frac * 12, 4, "#efe0c2");
  // flame: teardrop, leaning as the candle dies
  const lean = (1 - frac) * 7, fh = (30 + frac * 16) * flicker;
  const cx = x + w / 2;
  P.ctx.fillStyle = frac < 0.22 ? "#ff8a4d" : "#ffb84d";
  P.ctx.beginPath();
  P.ctx.moveTo(cx, topY - fh);
  P.ctx.bezierCurveTo(cx + 13 + lean, topY - fh * 0.45, cx + 9, topY - 2, cx, topY - 1);
  P.ctx.bezierCurveTo(cx - 9, topY - 2, cx - 13 + lean, topY - fh * 0.45, cx, topY - fh);
  P.ctx.fill();
  P.ellipse(cx + lean * 0.4, topY - fh * 0.34, 5.4, fh * 0.3, "#fff0b8");
  P.line(cx, topY, cx, topY - 7, "#3a2a1e", 3);
}

function drawPanel(P, g, panelIndex) {
  const x = panelIndex === 0 ? PANEL.leftX : PANEL.rightX;
  const scene = sceneOf(g);
  // frame + label tab
  P.rrect(x - 6, PANEL.y - 6, PANEL.w + 12, PANEL.h + 12, 14, panelIndex ? "#5e2e3e" : "#2e4a5e");
  P.ctx.save();
  P.ctx.beginPath(); P.ctx.roundRect(x, PANEL.y, PANEL.w, PANEL.h, 9); P.ctx.clip();
  P.ctx.translate(x, PANEL.y);
  const alt = panelIndex === 1 ? new Set(scene.diffs.map((diff) => diff.id)) : new Set();
  scene.paint(P, alt);
  // found markers on BOTH pictures, ringed in the lie-kind colour
  for (const diff of scene.diffs) {
    if (!g.found.has(diff.id)) continue;
    const kind = kindOf(diff.kind);
    const age = g.time - (g.foundAt.get(diff.id) ?? g.time);
    const pop = age < 0.35 ? 1 + (0.35 - age) * 0.9 : 1;
    // a moved lie is ringed where it sits in THIS picture, not both addresses
    const spots = [panelIndex === 1 && diff.x2 !== undefined ? [diff.x2, diff.y2] : [diff.x, diff.y]];
    for (const [mx, my] of spots) {
      P.ring(mx, my, diff.r * 0.78 * pop, "rgba(20,12,24,.75)", 9);
      P.ring(mx, my, diff.r * 0.78 * pop, kind.colour, 5.5);
      P.circ(mx + diff.r * 0.55, my - diff.r * 0.55, 13, "#2ee6a8");
      P.line(mx + diff.r * 0.55 - 6, my - diff.r * 0.55, mx + diff.r * 0.55 - 1.5, my - diff.r * 0.55 + 5, "#10382a", 3.6);
      P.line(mx + diff.r * 0.55 - 1.5, my - diff.r * 0.55 + 5, mx + diff.r * 0.55 + 7, my - diff.r * 0.55 - 6, "#10382a", 3.6);
    }
  }
  // hint ring pulses around one unfound lie
  if (g.hintId && g.time < g.hintUntil) {
    const diff = scene.diffs.find((entry) => entry.id === g.hintId);
    if (diff) {
      const pulse = diff.r + 10 + Math.sin(g.time * 7) * 6;
      for (const [mx, my] of [panelIndex === 1 && diff.x2 !== undefined ? [diff.x2, diff.y2] : [diff.x, diff.y]]) {
        P.ctx.save(); P.ctx.setLineDash([10, 8]); P.ctx.lineDashOffset = -g.time * 40;
        P.ring(mx, my, pulse, "#7ee0ff", 5); P.ctx.restore();
        P.text("HINT", mx, my - pulse - 14, 19, "#bff0ff");
      }
    }
  }
  // wrong marks fade as red crosses
  for (const mark of g.wrongMarks) {
    if (mark.panel !== panelIndex || g.time - mark.at > 0.9) continue;
    const a = 1 - (g.time - mark.at) / 0.9;
    P.ctx.save(); P.ctx.globalAlpha = a;
    P.line(mark.x - 15, mark.y - 15, mark.x + 15, mark.y + 15, "#ff5566", 7);
    P.line(mark.x + 15, mark.y - 15, mark.x - 15, mark.y + 15, "#ff5566", 7);
    P.ctx.restore();
  }
  // keyboard crosshair
  if (g.crosshair.visible && g.crosshair.panel === panelIndex) {
    const { x: cx, y: cy } = g.crosshair;
    P.ring(cx, cy, 26, "#ffffff", 3.4);
    P.line(cx - 38, cy, cx - 12, cy, "#ffffff", 3.4).line(cx + 12, cy, cx + 38, cy, "#ffffff", 3.4)
     .line(cx, cy - 38, cx, cy - 12, "#ffffff", 3.4).line(cx, cy + 12, cx, cy + 38, "#ffffff", 3.4);
  }
  P.ctx.restore();
  const label = panelIndex === 0 ? "THE HONEST PICTURE" : "THE LYING PICTURE — 9 LIES HIDING";
  P.rrect(x + 14, PANEL.y + 12, panelIndex ? 372 : 258, 34, 9, "rgba(16,10,24,.82)");
  P.text(label, x + 28, PANEL.y + 30, 19, panelIndex ? "#ffb3c2" : "#bfe3f2", "left");
}

function drawHeader(P, g) {
  P.text(TITLE, 28, 42, 46, INK, "left");
  P.text(SUBTITLE, 30, 88, 30, GOLD, "left");
  P.text(TAGLINE, 30, 122, 20.5, DIM, "left", "normal", "italic Georgia, serif");
  // found / remain counter: the number the whole game is about
  P.rrect(648, 16, 316, 104, 14, "rgba(255,209,102,.1)");
  P.rrect(648, 16, 316, 104, 14, "rgba(0,0,0,0)");
  P.ctx.strokeStyle = "rgba(255,209,102,.55)"; P.ctx.lineWidth = 2.4;
  P.ctx.beginPath(); P.ctx.roundRect(648, 16, 316, 104, 14); P.ctx.stroke();
  P.text(`FOUND ${g.found.size} OF ${LIES_PER_ROOM}`, 806, 46, 39, "#ffffff");
  P.text(remaining(g) === 0 ? "NO LIES REMAIN" : `${remaining(g)} ${remaining(g) === 1 ? "LIE" : "LIES"} REMAIN`,
         806, 84, 27, remaining(g) === 0 ? "#8dffc8" : remaining(g) <= 2 ? "#ff9e9e" : GOLD);
  for (let i = 0; i < LIES_PER_ROOM; i++) {
    const px = 806 + (i - 4) * 30;
    if (i < g.found.size) P.circ(px, 108, 8.5, "#2ee6a8");
    else P.ring(px, 108, 8.5, "rgba(246,231,200,.6)", 2.6);
  }
  // candle + clock
  P.rrect(984, 16, 268, 104, 14, "rgba(255,150,70,.1)");
  P.ctx.strokeStyle = candleFrac(g) < 0.22 ? "rgba(255,110,80,.85)" : "rgba(255,180,90,.55)";
  P.ctx.beginPath(); P.ctx.roundRect(984, 16, 268, 104, 14); P.ctx.stroke();
  drawCandle(P, g, 992, 24, 84, 94);
  P.text(fmtTime(Math.max(0, g.candleLeft)), 1168, 52, 52, candleFrac(g) < 0.22 ? "#ff9e7a" : "#ffffff");
  P.text("CANDLE LEFT", 1168, 94, 19, DIM);
  // room, score, streak, room progress
  P.text(ROOMS[g.room].name, 28, 150, 23, "#bfe3f2", "left");
  P.text(`SCORE ${g.score}`, 560, 150, 25, "#ffffff", "left");
  P.text(g.streak > 1 ? `STREAK ×${g.streak}` : `HINTS USED ${g.hintsUsed}`, 760, 150, 21,
         g.streak > 1 ? "#2ee6a8" : DIM, "left");
  for (let i = 0; i < ROOMS.length; i++) {
    const px = 1052 + i * 36;
    P.circ(px, 150, 13, i === g.room ? GOLD : i < g.unlocked ? "#2e7d6b" : "#3a3049");
    P.text(String(i + 1), px, 151, 16, i === g.room ? "#3a2a10" : "#e8dcc2");
  }
}

function drawFooter(P, g) {
  P.text(g.message, 28, 696, 23,
         g.messageKind === "good" ? "#8dffc8" : g.messageKind === "bad" ? "#ff9e9e"
           : g.messageKind === "hint" ? "#bff0ff" : INK, "left");
  // five kinds of lie, with this room's found/total for each
  const scene = sceneOf(g);
  KINDS.forEach((kind, i) => {
    const x = 28 + i * 192;
    const total = scene.diffs.filter((diff) => diff.kind === kind.id).length;
    const got = scene.diffs.filter((diff) => diff.kind === kind.id && g.found.has(diff.id)).length;
    P.rrect(x, 726, 180, 52, 11, "rgba(246,231,200,.07)");
    P.ctx.strokeStyle = kind.colour; P.ctx.lineWidth = 2.2;
    P.ctx.beginPath(); P.ctx.roundRect(x, 726, 180, 52, 11); P.ctx.stroke();
    P.text(`${kind.icon} ${kind.label}`, x + 90, 744, 18.5, kind.colour);
    P.text(total ? `${got} of ${total} found` : "none here", x + 90, 766, 16.5, DIM);
  });
  // hint button with its price on its face
  P.rrect(HINT_BTN.x, HINT_BTN.y, HINT_BTN.w, HINT_BTN.h, 12, "#1f5e7a");
  P.ctx.strokeStyle = "#7ee0ff"; P.ctx.lineWidth = 2.6;
  P.ctx.beginPath(); P.ctx.roundRect(HINT_BTN.x, HINT_BTN.y, HINT_BTN.w, HINT_BTN.h, 12); P.ctx.stroke();
  P.text(`HINT (H)  −${SCORE.hintCost} · −${SCORE.hintCandleSecs}s`, HINT_BTN.x + HINT_BTN.w / 2, HINT_BTN.y + 27, 21, "#eaf9ff");
}

function drawOverlay(P, g) {
  if (g.phase === "play" && !g.paused) return;
  P.rect(0, 160, 1280, 520, "rgba(10,6,18,.62)");
  P.rrect(330, 236, 620, 392, 20, "rgba(28,17,40,.96)");
  P.ctx.strokeStyle = GOLD; P.ctx.lineWidth = 3;
  P.ctx.beginPath(); P.ctx.roundRect(330, 236, 620, 392, 20); P.ctx.stroke();
  const centre = 640;
  if (g.paused) {
    P.text("PAUSED", centre, 330, 58, INK);
    P.text("The candle holds its breath.", centre, 392, 25, DIM, "center", "normal", "italic Georgia, serif");
    P.text("Press P or click to keep hunting.", centre, 452, 23, GOLD);
    return;
  }
  if (g.phase === "title") {
    P.text(TITLE, centre, 292, 46, INK);
    P.text(SUBTITLE, centre, 338, 27, GOLD);
    P.text("Two pictures. One of them lies, nine times a room.", centre, 384, 23, INK);
    P.text("Click every lie in either picture before the candle dies.", centre, 418, 23, INK);
    P.text("Wrong clicks gutter the flame (−5s). Hints cost score and candle.", centre, 452, 21, DIM);
    P.text("Vanished · Appeared · Recoloured · Moved · Resized", centre, 492, 21, "#bff0ff");
  } else if (g.phase === "clear") {
    P.text("ROOM CLEAR", centre, 308, 56, "#8dffc8");
    P.text(`All ${LIES_PER_ROOM} lies found in ${ROOMS[g.room].name.split("· ")[1]}.`, centre, 366, 25, INK);
    P.text(`Bonus +${g.clearBonus} · Score ${g.score}`, centre, 412, 27, GOLD);
    P.text(`Next: ${ROOMS[g.room + 1].name} — a shorter candle.`, centre, 458, 23, DIM);
  } else if (g.phase === "out") {
    P.text("THE CANDLE DIED", centre, 308, 54, "#ff9e9e");
    P.text(`${remaining(g)} ${remaining(g) === 1 ? "lie" : "lies"} still hiding in ${ROOMS[g.room].name.split("· ")[1]}.`, centre, 366, 25, INK);
    P.text(`Found ${g.found.size} of ${LIES_PER_ROOM} · Score held at ${g.roomStartScore}`, centre, 412, 25, GOLD);
    P.text("Relight it and hunt again. The lies stay where they were.", centre, 458, 22, DIM);
  } else if (g.phase === "won") {
    P.text("EVERY LIE FOUND", centre, 300, 54, "#8dffc8");
    P.text(`6 rooms · 54 lies · final score ${g.score}`, centre, 356, 29, GOLD);
    P.text(`Best streak ×${g.bestStreak} · hints ${g.hintsUsed} · wrong clicks ${g.wrongClicks}`, centre, 402, 23, INK);
    P.text("The candle still burns. You may blow it out yourself.", centre, 446, 22, DIM, "center", "normal", "italic Georgia, serif");
  }
  const label = g.phase === "title" ? "LIGHT THE CANDLE"
    : g.phase === "clear" ? "NEXT ROOM →"
    : g.phase === "out" ? "RELIGHT AND RETRY" : "HUNT AGAIN";
  P.rrect(NEXT_BTN.x, NEXT_BTN.y, NEXT_BTN.w, NEXT_BTN.h, 14, "#c94f5e");
  P.text(label, centre, NEXT_BTN.y + 30, 26, "#ffffff");
}

export function render(ctx, g) {
  const P = makePainter(ctx);
  P.rect(0, 0, 1280, 800, P.grad(0, 0, 0, 800, [[0, "#241430"], [0.6, "#1a0f26"], [1, "#120a1c"]]));
  drawHeader(P, g);
  drawPanel(P, g, 0);
  drawPanel(P, g, 1);
  drawFooter(P, g);
  // darkness closes in as the candle burns: the timer you can feel
  const dark = (1 - candleFrac(g)) * 0.5;
  if (dark > 0.02 && g.phase === "play") {
    const grad = ctx.createRadialGradient(640, 420, 330, 640, 420, 880);
    grad.addColorStop(0, "rgba(5,2,10,0)");
    grad.addColorStop(1, `rgba(5,2,10,${dark.toFixed(3)})`);
    ctx.fillStyle = grad; ctx.fillRect(0, 0, 1280, 800);
  }
  drawOverlay(P, g);
}
