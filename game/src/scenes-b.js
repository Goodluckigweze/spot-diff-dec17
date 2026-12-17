// scenes-b.js — rooms 4-6, same contract as scenes-a.js: one painter, both panels,
// `alt` carries the active lie ids for the lying picture.
const d = (id, kind, x, y, r, label, x2, y2) => ({ id, kind, x, y, r, label, x2, y2 });

export const GREENHOUSE = {
  id: "greenhouse",
  diffs: [
    d("butterfly", "moved", 150, 120, 36, "the butterfly moved", 238, 96),
    d("sunflower", "resized", 500, 210, 46, "the sunflower grew"),
    d("rose", "recoloured", 96, 330, 34, "a rose changed colour"),
    d("can", "vanished", 330, 430, 38, "the watering can vanished"),
    d("bees", "appeared", 420, 130, 36, "bees appeared by the hive"),
    d("pot", "moved", 180, 440, 38, "a flowerpot moved", 252, 440),
    d("birdhouse", "recoloured", 86, 150, 38, "the birdhouse changed colour"),
    d("mushroom", "appeared", 452, 452, 32, "mushrooms appeared"),
    d("leaf", "vanished", 300, 250, 40, "a great leaf vanished"),
  ],
  paint(P, alt) {
    const A = (id) => alt.has(id);
    P.rect(0, 0, 590, 500, P.grad(0, 0, 0, 500, [[0, "#bfe8d8"], [0.6, "#dff3d0"], [1, "#a8d898"]]));
    // glasshouse frame
    P.poly([[40, 150], [295, 30], [550, 150], [550, 500], [40, 500]], "rgba(255,255,255,.16)");
    P.line(40, 150, 295, 30, "#4a7a5e", 7).line(295, 30, 550, 150, "#4a7a5e", 7)
     .line(40, 150, 40, 500, "#4a7a5e", 7).line(550, 150, 550, 500, "#4a7a5e", 7)
     .line(40, 150, 550, 150, "#4a7a5e", 5).line(295, 30, 295, 500, "rgba(74,122,94,.55)", 4);
    for (const x of [128, 210, 380, 462]) P.line(x, 150 - Math.abs(295 - x) * 0.47, x, 500, "rgba(74,122,94,.4)", 3.4);
    P.circ(295, 74, 26, "#fff3b8").glow(295, 74, 90, "rgba(255,240,170,.55)");
    // hanging planters
    const hanger = (x, y) => {
      P.line(x, y - 64, x, y, "#6e4a33", 3);
      P.poly([[x - 30, y], [x + 30, y], [x + 20, y + 30], [x - 20, y + 30]], "#b85c48");
      for (let i = 0; i < 7; i++)
        P.leaf(x + Math.sin(i * 2.4) * 30, y - 8 - (i % 3) * 13, 16, i % 2 ? "#3f9e57" : "#6ec96e", i * 1.1);
      P.circ(x - 18, y - 16, 6, "#ff8fab").circ(x + 20, y - 24, 6, "#ffd166").circ(x + 2, y - 34, 6, "#c3a6ff");
    };
    hanger(150, 210); hanger(440, 210);
    // birdhouse (recolours)
    P.line(86, 262, 86, 196, "#6e4a33", 7);
    P.rrect(58, 126, 56, 72, 6, A("birdhouse") ? "#3f7fd6" : "#e0a458");
    P.tri(48, 128, 86, 96, 124, 128, "#a83a4e");
    P.circ(86, 150, 14, "#3a2a1e").line(74, 178, 98, 178, "#6e4a33", 5);
    P.circ(86, 150, 5, "#f7e8b8");
    // beehive; bees appear
    P.line(420, 150, 420, 96, "#6e4a33", 3.4);
    for (let i = 0; i < 4; i++) P.rrect(392 + i * 3, 96 + i * 20, 56 - i * 6, 22, 10, i % 2 ? "#e8b84b" : "#f2cd72");
    P.ellipse(420, 168, 11, 7, "#5a3a1e");
    if (A("bees")) for (const [bx, by] of [[384, 118], [458, 104], [446, 150], [392, 158]]) {
      P.ellipse(bx, by, 10, 7, "#ffd166").line(bx - 2, by - 6, bx - 2, by + 6, "#3a2a1e", 4)
       .line(bx + 4, by - 6, bx + 4, by + 6, "#3a2a1e", 4)
       .ellipse(bx, by - 10, 8, 4.6, "rgba(255,255,255,.85)", -0.4);
    }
    // butterfly (moved lie)
    const bx = A("butterfly") ? 238 : 150, by = A("butterfly") ? 96 : 120;
    P.ellipse(bx - 15, by - 8, 16, 10, "#c96ad6", -0.6).ellipse(bx + 15, by - 8, 16, 10, "#c96ad6", 0.6)
     .ellipse(bx - 12, by + 9, 12, 8, "#8e6cc9", 0.5).ellipse(bx + 12, by + 9, 12, 8, "#8e6cc9", -0.5)
     .ellipse(bx, by, 4.4, 15, "#3a2a4e").circ(bx - 15, by - 9, 4, "#ffe9a0").circ(bx + 15, by - 9, 4, "#ffe9a0");
    // great monstera centre; a leaf vanishes
    P.poly([[268, 428], [322, 428], [312, 372], [278, 372]], "#a85a48");
    for (let i = 0; i < 7; i++) {
      if (i === 3 && A("leaf")) continue;
      const a = -Math.PI / 2 + (i - 3) * 0.42, len = 96 + (i % 3) * 26;
      const ex = 295 + Math.cos(a) * len, ey = 378 + Math.sin(a) * len;
      P.line(295, 378, ex, ey, "#2e7d4f", 5);
      P.leaf(ex, ey, i === 3 ? 40 : 30, i % 2 ? "#2e9e57" : "#46b96e", a + Math.PI / 2);
    }
    // sunflower (resized lie)
    const sr = A("sunflower") ? 46 : 30;
    P.line(500, 452, 500, 210 + sr * 0.4, "#2e7d4f", 8);
    P.leaf(478, 356, 24, "#46b96e", -0.9).leaf(524, 398, 24, "#3f9e57", 0.9);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      P.ellipse(500 + Math.cos(a) * sr * 0.95, 210 + Math.sin(a) * sr * 0.95, sr * 0.42, sr * 0.2, "#ffb84d", a);
    }
    P.circ(500, 210, sr * 0.72, "#6e4a1e");
    for (let i = 0; i < 14; i++) P.circ(500 + Math.sin(i * 2.7) * sr * 0.45, 210 + Math.cos(i * 2.1) * sr * 0.45, 3, "#4a3010");
    // rose bush left; a rose recolours
    for (let i = 0; i < 10; i++)
      P.leaf(60 + P.rnd(i, 12) * 90, 300 + P.rnd(i, 13) * 90, 20, i % 2 ? "#2e9e57" : "#46b96e", i * 1.3);
    const rose = (x, y, c) => { P.circ(x, y, 13, c).arc(x, y, 8, 0.4, 4.6, "rgba(0,0,0,.28)", 3)
      .arc(x, y, 4, 2, 6.4, "rgba(255,255,255,.5)", 2.6); };
    rose(96, 330, A("rose") ? "#3f7fd6" : "#e0244e");
    rose(58, 368, "#ff8fab"); rose(134, 372, "#e0244e"); rose(80, 300, "#ffd166");
    // path stones + grass tufts
    P.rect(0, 452, 590, 48, "#8fc47a");
    for (let i = 0; i < 5; i++) P.ellipse(120 + i * 92, 478 - (i % 2) * 8, 36, 12, "#cfd8c2");
    for (let i = 0; i < 34; i++) {
      const x = P.rnd(i, 14) * 586;
      P.line(x, 498, x - 4, 480 - P.rnd(i, 15) * 12, "#5ea85e", 2.6)
       .line(x, 498, x + 5, 482 - P.rnd(i, 16) * 10, "#6ec96e", 2.6);
    }
    // flowerpots; one moves
    const pot = (x, cols) => {
      P.poly([[x - 30, 468], [x + 30, 468], [x + 22, 424], [x - 22, 424]], "#c96a4a")
       .rrect(x - 33, 416, 66, 14, 4, "#b85c48");
      for (let i = 0; i < 5; i++) {
        const fx = x - 22 + i * 11;
        P.line(x, 420, fx, 392 - (i % 2) * 12, "#2e7d4f", 3.4).circ(fx, 388 - (i % 2) * 12, 9, cols[i % cols.length])
         .circ(fx, 388 - (i % 2) * 12, 3.6, "#fff3b8");
      }
    };
    pot(A("pot") ? 252 : 180, ["#ff8fab", "#ffd166", "#c3a6ff"]);
    pot(96, ["#e8553f", "#fff6e0", "#ff8fab"]);
    // watering can (vanishes)
    if (!A("can")) {
      P.rrect(306, 414, 52, 42, 9, "#3f8e9e");
      P.poly([[358, 424], [392, 402], [398, 412], [360, 440]], "#357a88").circ(396, 406, 9, "#2e6b78");
      P.arc(318, 414, 20, Math.PI * 0.95, Math.PI * 1.9, "#357a88", 7);
      P.circ(332, 434, 7, "#bfe8f2");
    }
    // mushrooms appear
    const shroom = (x, y, s) => { P.rrect(x - 6 * s, y, 12 * s, 22 * s, 5, "#f6ead2")
      .arc(x, y + 2, 20 * s, Math.PI, 0, "#e8553f", 15 * s)
      .circ(x - 8 * s, y - 8 * s, 3.4 * s, "#fff6e0").circ(x + 7 * s, y - 5 * s, 2.6 * s, "#fff6e0"); };
    shroom(548, 452, 1);
    if (A("mushroom")) { shroom(452, 452, 1.25); shroom(484, 466, 0.8); }
    // snail + ladybirds for density
    P.ellipse(388, 478, 22, 10, "#e8c98a").circ(382, 466, 15, "#c96a8a")
     .arc(382, 466, 9, 0, 5.4, "#a84a6e", 3.4).line(406, 470, 414, 456, "#e8c98a", 3.4).circ(415, 454, 3.4, "#3a2a1e");
    P.circ(210, 330, 8, "#e0244e").line(210, 322, 210, 338, "#2a1a1a", 2.6).circ(206, 328, 2, "#2a1a1a");
  },
};

export const STATION = {
  id: "station",
  diffs: [
    d("moon", "recoloured", 508, 72, 38, "the moon changed colour"),
    d("sign", "vanished", 190, 92, 48, "a letter vanished from the station sign"),
    d("window", "appeared", 330, 262, 36, "a lit window appeared"),
    d("suitcase", "moved", 128, 442, 40, "a suitcase moved", 208, 442),
    d("lamp", "resized", 84, 196, 42, "a platform lamp grew"),
    d("clock", "moved", 430, 120, 38, "the station clock moved", 430, 178),
    d("cat", "vanished", 520, 446, 34, "the station cat vanished"),
    d("poster", "recoloured", 540, 300, 40, "the poster changed colour"),
    d("star", "appeared", 120, 56, 30, "a bright star appeared"),
  ],
  paint(P, alt) {
    const A = (id) => alt.has(id);
    P.rect(0, 0, 590, 500, P.grad(0, 0, 0, 500, [[0, "#141c38"], [0.55, "#2c3a63"], [1, "#3a4470"]]));
    for (let i = 0; i < 70; i++) P.circ(P.rnd(i, 17) * 590, P.rnd(i, 18) * 210, P.rnd(i, 19) * 1.8 + 0.7, "rgba(255,244,200,.8)");
    if (A("star")) P.star(120, 56, 16, "#ffe98a").glow(120, 56, 44, "rgba(255,230,140,.6)");
    // moon (recolours)
    P.glow(508, 72, 86, A("moon") ? "rgba(255,150,120,.5)" : "rgba(240,240,210,.45)");
    P.circ(508, 72, 32, A("moon") ? "#ff9e7a" : "#f4ead0");
    P.circ(496, 62, 6, "rgba(160,140,110,.5)").circ(520, 84, 4.6, "rgba(160,140,110,.5)").circ(512, 58, 3.4, "rgba(160,140,110,.45)");
    P.cloud(300, 60, 44, "rgba(90,105,150,.75)").cloud(120, 128, 36, "rgba(80,95,140,.7)");
    // station sign; a letter vanishes
    P.line(84, 150, 84, 104, "#22304e", 7).line(296, 150, 296, 104, "#22304e", 7);
    P.rrect(62, 62, 256, 52, 10, "#f4ead8").rrect(70, 69, 240, 38, 7, "#24365e");
    P.text(A("sign") ? "NIGHT LNE" : "NIGHT LINE", 190, 89, 28, "#ffe9a0");
    // clock (moved lie, drops lower)
    const cy = A("clock") ? 178 : 120;
    P.line(430, 62, 430, cy - 30, "#22304e", 6);
    P.circ(430, cy, 32, "#f4ead8").ring(430, cy, 32, "#c9a35e", 7);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      P.circ(430 + Math.cos(a) * 24, cy + Math.sin(a) * 24, i % 3 ? 1.7 : 3, "#33475e");
    }
    P.line(430, cy, 430 + 12, cy - 12, "#33475e", 5).line(430, cy, 430 - 4, cy - 21, "#c94f4f", 4)
     .circ(430, cy, 4.2, "#33475e");
    // train body
    P.rrect(30, 208, 470, 128, 22, "#7a2e3e");
    P.rrect(30, 208, 470, 30, 15, "#93394d").rect(30, 306, 470, 30, "#5e2231");
    P.line(30, 292, 500, 292, "#ffd166", 6);
    P.text("MIDNIGHT EXPRESS", 265, 224, 19, "#ffe9a0");
    // carriage windows; one extra lit window appears
    for (let i = 0; i < 6; i++) {
      const x = 58 + i * 76;
      if (i === 3 && !A("window")) { P.rrect(x, 244, 56, 44, 9, "#3a2a3e"); continue; }
      P.rrect(x, 244, 56, 44, 9, "#ffe3a3");
      P.circ(x + 18 + (i % 3) * 10, 272, 9, "#8a5f6e").ellipse(x + 18 + (i % 3) * 10, 290, 13, 8, "#5e4470");
      P.line(x + 28, 244, x + 28, 288, "#b8863e", 3.4);
    }
    if (A("window")) P.glow(330, 262, 56, "rgba(255,220,140,.55)");
    // locomotive front right
    P.rrect(500, 196, 78, 140, 16, "#33475e").rrect(512, 214, 54, 46, 9, "#ffe3a3");
    P.glow(556, 312, 62, "rgba(255,230,160,.65)").circ(556, 312, 15, "#fff3c4").ring(556, 312, 15, "#c9a35e", 5);
    P.rrect(516, 168, 30, 34, 6, "#22344a").ellipse(531, 162, 26, 12, "rgba(220,228,245,.8)")
     .ellipse(552, 140, 34, 15, "rgba(220,228,245,.65)").ellipse(500, 146, 26, 12, "rgba(220,228,245,.55)");
    // wheels + track
    for (const x of [92, 196, 300, 404, 536]) {
      P.circ(x, 352, 27, "#1c2438").ring(x, 352, 27, "#8a94a8", 6).circ(x, 352, 8, "#c9a35e");
      for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI;
        P.line(x - Math.cos(a) * 22, 352 - Math.sin(a) * 22, x + Math.cos(a) * 22, 352 + Math.sin(a) * 22, "#5e6a82", 4);
      }
    }
    P.rect(0, 382, 590, 10, "#8a94a8");
    for (let i = 0; i < 15; i++) P.rect(8 + i * 40, 392, 26, 9, "#4a3a2e");
    // platform
    P.rect(0, 404, 590, 96, "#4a4a63").rect(0, 404, 590, 9, "#ffd166");
    for (let i = 0; i < 8; i++) P.line(i * 80, 413, i * 80 - 18, 500, "rgba(20,20,40,.4)", 3);
    // platform lamp (resized lie)
    const lr = A("lamp") ? 30 : 19;
    P.line(84, 404, 84, 196 + lr, "#22304e", 8);
    P.glow(84, 196, lr * 3.4, "rgba(255,210,120,.55)");
    P.circ(84, 196, lr, "#ffe9a0").ring(84, 196, lr, "#33475e", 5)
     .tri(84 - lr - 8, 196 - lr + 4, 84 + lr + 8, 196 - lr + 4, 84, 196 - lr - 20, "#22344a");
    const lamp2 = (x) => { P.line(x, 404, x, 258, "#22304e", 7).glow(x, 244, 56, "rgba(255,210,120,.45)")
      .circ(x, 244, 15, "#ffe9a0").ring(x, 244, 15, "#33475e", 4); };
    // (second lamp sits behind the train roofline gap on the far platform)
    P.line(356, 404, 356, 404, "#22304e", 1);
    // poster (recolours)
    P.rrect(506, 258, 68, 92, 5, "#f4ead8");
    P.rrect(512, 264, 56, 60, 4, A("poster") ? "#1f9e9a" : "#e8553f");
    P.circ(540, 288, 15, "#ffe9a0").poly([[512, 324], [532, 300], [548, 316], [560, 304], [568, 324]], "#24365e");
    P.text("SEASIDE", 540, 338, 12.5, "#33475e");
    // luggage; a suitcase moves
    const suitcase = (x, c) => { P.rrect(x - 36, 420, 72, 44, 8, c)
      .line(x - 36, 442, x + 36, 442, "rgba(0,0,0,.3)", 4)
      .arc(x, 420, 15, Math.PI, 0, "#5a3a2a", 5)
      .rrect(x - 24, 430, 16, 12, 3, "#ffe9a0").rrect(x + 10, 448, 16, 12, 3, "#bfe3f2"); };
    suitcase(A("suitcase") ? 208 : 128, "#2e7d6b");
    suitcase(300, "#c96a4a");
    P.rrect(268, 388, 64, 34, 7, "#8e6cc9").line(268, 405, 332, 405, "rgba(0,0,0,.3)", 4);
    // bench + waiting passenger silhouette
    P.rect(368, 448, 128, 12, "#6e4a33").rect(368, 416, 128, 10, "#8a5f43");
    P.rect(378, 460, 10, 30, "#33475e").rect(476, 460, 10, 30, "#33475e");
    P.circ(424, 398, 14, "#e8b898").rrect(406, 412, 36, 40, 12, "#3f5e8a")
     .tri(404, 390, 444, 390, 424, 368, "#c94f4f").circ(424, 366, 6, "#f4ead8");
    // station cat (vanishes)
    if (!A("cat")) {
      P.ellipse(520, 452, 30, 17, "#2a2a3e").circ(546, 438, 14, "#2a2a3e");
      P.tri(536, 428, 540, 412, 546, 427, "#2a2a3e").tri(548, 427, 556, 412, 559, 428, "#2a2a3e");
      P.circ(542, 436, 2.8, "#ffd166").circ(552, 436, 2.8, "#ffd166");
      P.arc(492, 446, 18, Math.PI * 0.8, Math.PI * 1.8, "#2a2a3e", 8);
    }
    P.text("PLATFORM 9", 140, 478, 17, "rgba(244,234,216,.75)");
  },
};

export const CLOCKTOWER = {
  id: "clocktower",
  diffs: [
    d("gear", "recoloured", 118, 140, 46, "a great gear changed colour"),
    d("bell", "resized", 472, 118, 44, "the bell grew"),
    d("key", "vanished", 300, 330, 36, "a brass key vanished"),
    d("owl", "appeared", 392, 196, 36, "an owl appeared in the rafters"),
    d("hourglass", "moved", 168, 420, 38, "the hourglass moved", 248, 420),
    d("candle", "vanished", 500, 400, 34, "a candle vanished"),
    d("map", "recoloured", 300, 128, 48, "the star map changed colour"),
    d("mouse", "moved", 96, 458, 36, "the mouse moved", 176, 458),
    d("star", "appeared", 540, 250, 30, "a star appeared in the window"),
  ],
  paint(P, alt) {
    const A = (id) => alt.has(id);
    P.rect(0, 0, 590, 500, P.grad(0, 0, 0, 500, [[0, "#2a2138"], [1, "#453154"]]));
    for (let i = 0; i < 7; i++) P.line(0, 40 + i * 68, 590, 40 + i * 68, "rgba(0,0,0,.22)", 3);
    for (let i = 0; i < 9; i++) P.line(i * 72 + (i % 2) * 30, 0, i * 72 + (i % 2) * 30, 500, "rgba(0,0,0,.14)", 3);
    // beams
    P.poly([[0, 44], [590, 44], [590, 66], [0, 66]], "#4a3220");
    P.poly([[40, 66], [110, 66], [40, 150]], "#3e2a1a").poly([[550, 66], [480, 66], [550, 150]], "#3e2a1a");
    // star map (recolours)
    P.rrect(226, 72, 148, 112, 8, "#6e4a33");
    P.rrect(234, 80, 132, 96, 5, A("map") ? "#7a2e4e" : "#1d3448");
    const pts = [[256, 104], [282, 92], [306, 112], [330, 98], [348, 124], [318, 142], [284, 150], [262, 132]];
    for (let i = 0; i < pts.length - 1; i++)
      P.line(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], "rgba(255,233,160,.75)", 2.2);
    for (const [x, y] of pts) P.star(x, y, 6, "#ffe98a");
    P.ring(300, 128, 15, "rgba(255,233,160,.8)", 2.4);
    // great gears; one recolours
    const gear = (x, y, r, c, teeth) => {
      for (let i = 0; i < teeth; i++) {
        const a = (i / teeth) * Math.PI * 2;
        P.ctx.save(); P.ctx.translate(x + Math.cos(a) * r, y + Math.sin(a) * r); P.ctx.rotate(a);
        P.rrect(-7, -11, 18, 22, 4, c); P.ctx.restore();
      }
      P.circ(x, y, r, c).circ(x, y, r * 0.62, "#2a2138");
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2 + 0.4;
        P.line(x, y, x + Math.cos(a) * r * 0.9, y + Math.sin(a) * r * 0.9, c, 11);
      }
      P.circ(x, y, r * 0.24, "#e8d5a0").circ(x, y, r * 0.11, "#5a3a1e");
    };
    gear(118, 140, 52, A("gear") ? "#2ee6c8" : "#c9a35e", 10);
    gear(196, 216, 34, "#9a7ab8", 8);
    gear(84, 248, 26, "#b8863e", 8);
    // bell (resized lie)
    const bs = A("bell") ? 1.42 : 1;
    P.line(472, 66, 472, 88, "#3e2a1a", 8);
    P.glow(472, 128, 80, "rgba(255,210,120,.35)");
    P.poly([[472 - 34 * bs, 150 * 1 + (bs - 1) * 26], [472 - 20 * bs, 92], [472 + 20 * bs, 92],
            [472 + 34 * bs, 150 + (bs - 1) * 26]], "#e8b84b");
    P.ellipse(472, 150 + (bs - 1) * 26, 36 * bs, 11 * bs, "#c9973a");
    P.circ(472, 162 + (bs - 1) * 26, 10 * bs, "#8a6a2e");
    P.arc(472, 118, 22 * bs, Math.PI * 1.15, Math.PI * 1.6, "rgba(255,246,220,.8)", 6);
    // arched window right; a star appears
    P.rrect(500, 196, 72, 118, 34, "#4a3220").rrect(508, 204, 56, 102, 28, "#141c38");
    for (let i = 0; i < 12; i++) P.circ(514 + P.rnd(i, 21) * 44, 214 + P.rnd(i, 22) * 82, 1.9, "#ffeeb8");
    P.circ(536, 232, 13, "#f4ead0").circ(542, 228, 11, "#141c38");
    if (A("star")) P.star(540, 272, 15, "#ffe98a").glow(540, 272, 40, "rgba(255,230,140,.6)");
    P.line(536, 204, 536, 306, "#4a3220", 5);
    // owl appears in rafters
    if (A("owl")) {
      P.ellipse(392, 196, 20, 25, "#8a5f43").ellipse(392, 206, 12, 15, "#e8d5b0");
      P.circ(384, 184, 8, "#fff6e0").circ(400, 184, 8, "#fff6e0");
      P.circ(384, 184, 3.4, "#22344a").circ(400, 184, 3.4, "#22344a");
      P.tri(388, 192, 396, 192, 392, 199, "#e0a458");
      P.line(374, 222, 410, 222, "#4a3220", 7);
    } else {
      P.line(374, 222, 410, 222, "#4a3220", 7);
      P.circ(392, 210, 4, "#6e4a33");
    }
    // workbench: keys (one vanishes), tools, blueprints
    P.rect(196, 372, 240, 16, "#6e4a33").rect(210, 388, 14, 72, "#4a3220").rect(408, 388, 14, 72, "#4a3220");
    P.rrect(224, 330, 120, 42, 5, "#dfe9f2");
    P.ring(262, 351, 15, "#5b7fb8", 3).line(284, 338, 332, 338, "#5b7fb8", 3)
     .line(284, 350, 324, 350, "#8aa8c8", 3).line(284, 362, 332, 362, "#8aa8c8", 3);
    const key = (x, y, rot) => {
      P.ctx.save(); P.ctx.translate(x, y); P.ctx.rotate(rot);
      P.ring(0, 0, 11, "#e8b84b", 6).line(10, 0, 40, 0, "#e8b84b", 7)
       .line(32, 0, 32, 11, "#e8b84b", 6).line(40, 0, 40, 14, "#e8b84b", 6);
      P.ctx.restore();
    };
    key(368, 344, 0.3); key(384, 366, -0.2);
    if (!A("key")) key(292, 330, 0.9);
    // pendulum clock centre-left
    P.rrect(96, 300, 64, 150, 10, "#4a3220").rrect(104, 308, 48, 134, 7, "#5e4028");
    P.circ(128, 338, 21, "#f4ead8").line(128, 338, 128 + 9, 338 - 9, "#33475e", 4)
     .line(128, 338, 128 - 3, 338 - 15, "#c94f4f", 3.4).circ(128, 338, 3.4, "#33475e");
    P.line(128, 362, 140, 420, "#c9a35e", 4).circ(142, 428, 13, "#e8b84b");
    // hourglass (moved lie)
    const hx = A("hourglass") ? 248 : 168;
    P.rrect(hx - 26, 384, 52, 10, "#6e4a33").rrect(hx - 26, 452, 52, 10, "#6e4a33");
    P.poly([[hx - 20, 394], [hx + 20, 394], [hx + 4, 423], [hx - 4, 423]], "rgba(210,235,245,.8)");
    P.poly([[hx - 4, 423], [hx + 4, 423], [hx + 20, 452], [hx - 20, 452]], "rgba(210,235,245,.8)");
    P.poly([[hx - 13, 402], [hx + 13, 402], [hx, 420]], "#f2cd72");
    P.poly([[hx - 14, 452], [hx + 14, 452], [hx, 434]], "#f2cd72");
    P.line(hx, 420, hx, 438, "#f2cd72", 3);
    // candles right; one vanishes
    const candle = (x, h) => {
      P.glow(x, 428 - h, 48, "rgba(255,190,90,.55)");
      P.rrect(x - 10, 428 - h, 20, h, 4, "#f4ead8")
       .ellipse(x, 420 - h, 6.6, 11, "#ffb84d").ellipse(x, 424 - h, 3.4, 6.4, "#fff0b8");
    };
    P.rect(452, 428, 110, 12, "#4a3220");
    candle(468, 44); candle(532, 58);
    if (!A("candle")) candle(500, 34);
    // floor + rug + mouse (moved lie)
    P.rect(0, 462, 590, 38, "#33241e");
    P.ellipse(320, 480, 180, 17, "#6e3a5e").ellipse(320, 480, 132, 11, "#8e4a7a");
    const mx = A("mouse") ? 176 : 96;
    P.ellipse(mx, 458, 24, 13, "#9a94a8").circ(mx + 24, 450, 11, "#9a94a8");
    P.circ(mx + 18, 438, 7, "#c9c2d8").circ(mx + 18, 438, 3.6, "#f2b8c6");
    P.circ(mx + 28, 448, 2.6, "#1c1420").circ(mx + 34, 454, 2.6, "#f2b8c6");
    P.arc(mx - 34, 462, 20, Math.PI * 0.7, Math.PI * 1.5, "#d8a8b8", 4);
    P.circ(452, 478, 12, "#e8b84b").star(452, 478, 6, "#8a6a2e");
  },
};
