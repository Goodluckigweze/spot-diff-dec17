// paint.js — tiny canvas vocabulary every room is painted with.
// All coordinates are panel-local (590 x 500); the renderer translates per panel.
export function makePainter(ctx) {
  const P = {
    ctx,
    fill(c) { ctx.fillStyle = c; return P; },
    stroke(c, w = 2) { ctx.strokeStyle = c; ctx.lineWidth = w; return P; },
    rect(x, y, w, h, c) { if (c) ctx.fillStyle = c; ctx.fillRect(x, y, w, h); return P; },
    rrect(x, y, w, h, r, c) {
      if (c) ctx.fillStyle = c;
      ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fill(); return P;
    },
    circ(x, y, r, c) {
      if (c) ctx.fillStyle = c;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); return P;
    },
    ring(x, y, r, c, w = 3) {
      ctx.strokeStyle = c; ctx.lineWidth = w;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke(); return P;
    },
    ellipse(x, y, rx, ry, c, rot = 0) {
      if (c) ctx.fillStyle = c;
      ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); ctx.fill(); return P;
    },
    tri(x1, y1, x2, y2, x3, y3, c) {
      if (c) ctx.fillStyle = c;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.lineTo(x3, y3);
      ctx.closePath(); ctx.fill(); return P;
    },
    poly(points, c) {
      if (c) ctx.fillStyle = c;
      ctx.beginPath(); ctx.moveTo(points[0][0], points[0][1]);
      for (const [x, y] of points.slice(1)) ctx.lineTo(x, y);
      ctx.closePath(); ctx.fill(); return P;
    },
    line(x1, y1, x2, y2, c, w = 3) {
      ctx.strokeStyle = c; ctx.lineWidth = w; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); return P;
    },
    arc(x, y, r, a0, a1, c, w = 3) {
      ctx.strokeStyle = c; ctx.lineWidth = w; ctx.lineCap = "round";
      ctx.beginPath(); ctx.arc(x, y, r, a0, a1); ctx.stroke(); return P;
    },
    text(str, x, y, size, c, align = "center", weight = "bold", font = "Georgia, serif") {
      ctx.fillStyle = c; ctx.textAlign = align; ctx.textBaseline = "middle";
      ctx.font = `${weight} ${size}px ${font}`; ctx.fillText(str, x, y); return P;
    },
    grad(x0, y0, x1, y1, stops) {
      const g = ctx.createLinearGradient(x0, y0, x1, y1);
      for (const [at, c] of stops) g.addColorStop(at, c);
      return g;
    },
    // Deterministic pseudo-random from an index: texture that never flickers.
    rnd(i, salt = 0) {
      const v = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
      return v - Math.floor(v);
    },
    star(x, y, r, c) {
      ctx.fillStyle = c; ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const a = -Math.PI / 2 + (i * Math.PI) / 5, rad = i % 2 ? r * 0.45 : r;
        const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
        i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
      }
      ctx.closePath(); ctx.fill(); return P;
    },
    heart(x, y, s, c) {
      ctx.fillStyle = c; ctx.beginPath();
      ctx.moveTo(x, y + s * 0.85);
      ctx.bezierCurveTo(x - s * 1.25, y, x - s * 0.55, y - s, x, y - s * 0.3);
      ctx.bezierCurveTo(x + s * 0.55, y - s, x + s * 1.25, y, x, y + s * 0.85);
      ctx.fill(); return P;
    },
    leaf(x, y, s, c, rot = 0) {
      ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.fillStyle = c;
      ctx.beginPath(); ctx.moveTo(0, -s);
      ctx.quadraticCurveTo(s * 0.75, 0, 0, s);
      ctx.quadraticCurveTo(-s * 0.75, 0, 0, -s); ctx.fill();
      ctx.strokeStyle = "rgba(0,0,0,.25)"; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(0, -s); ctx.lineTo(0, s); ctx.stroke();
      ctx.restore(); return P;
    },
    cloud(x, y, s, c) {
      P.ellipse(x, y, s, s * 0.42, c).ellipse(x - s * 0.55, y + s * 0.1, s * 0.62, s * 0.34, c)
       .ellipse(x + s * 0.55, y + s * 0.1, s * 0.66, s * 0.36, c)
       .ellipse(x, y - s * 0.28, s * 0.58, s * 0.4, c);
      return P;
    },
    glow(x, y, r, c) {
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, c); g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); return P;
    },
    shadow(x, y, rx, ry) { return P.ellipse(x, y, rx, ry, "rgba(20,8,20,.28)"); },
  };
  return P;
}
