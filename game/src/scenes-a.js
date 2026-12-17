// scenes-a.js — rooms 1-3. Each painter draws the honest picture; `alt` holds the
// lie ids active in the lying picture, so one painter produces both panels and a
// difference can never drift away from its click target.
const d = (id, kind, x, y, r, label, x2, y2) => ({ id, kind, x, y, r, label, x2, y2 });

export const HARBOUR = {
  id: "harbour",
  diffs: [
    d("sun", "resized", 468, 82, 42, "the sun shrank"),
    d("gull", "vanished", 322, 88, 34, "a gull vanished"),
    d("lighthouse", "recoloured", 72, 238, 40, "the lighthouse stripe changed colour"),
    d("boat", "moved", 248, 356, 52, "the red boat drifted", 312, 356),
    d("flag", "recoloured", 538, 292, 34, "the pier flag changed colour"),
    d("buoy", "appeared", 502, 416, 32, "a buoy appeared"),
    d("crate", "vanished", 208, 452, 36, "a crate vanished"),
    d("lantern", "moved", 386, 440, 36, "the lantern moved", 456, 440),
    d("starfish", "appeared", 118, 472, 30, "a starfish appeared"),
  ],
  paint(P, alt) {
    const A = (id) => alt.has(id);
    P.rect(0, 0, 590, 500, P.grad(0, 0, 0, 330, [[0, "#2b4a7a"], [0.55, "#7fb2d9"], [1, "#f7c98b"]]));
    // sun (resized lie) with rays
    const sr = A("sun") ? 19 : 34;
    P.glow(468, 82, 95, "rgba(255,190,90,.55)");
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      P.line(468 + Math.cos(a) * (sr + 7), 82 + Math.sin(a) * (sr + 7),
             468 + Math.cos(a) * (sr + 20), 82 + Math.sin(a) * (sr + 20), "#ffd98a", 5);
    }
    P.circ(468, 82, sr, "#ffdf8e").circ(468, 82, sr * 0.72, "#fff3c4");
    P.cloud(150, 66, 52, "rgba(255,244,230,.92)").cloud(352, 128, 40, "rgba(255,238,220,.85)")
     .cloud(70, 150, 34, "rgba(255,240,225,.8)");
    // gulls; one vanishes
    const gull = (x, y, s) => { P.arc(x - s, y, s, Math.PI * 1.08, Math.PI * 1.92, "#23405e", 3.4)
                                 .arc(x + s, y, s, Math.PI * 1.08, Math.PI * 1.92, "#23405e", 3.4); };
    gull(210, 112, 13); gull(392, 62, 11); gull(120, 196, 10);
    if (!A("gull")) gull(322, 88, 15);
    // distant headland + harbour houses
    P.poly([[0, 308], [150, 262], [300, 292], [590, 276], [590, 330], [0, 330]], "#4a6b8a");
    const houseCols = ["#e8a87c", "#f2d5a0", "#c97b6a", "#a8c3a0", "#e5b8d0", "#f0e0b8"];
    for (let i = 0; i < 6; i++) {
      const hx = 150 + i * 62, hy = 268 - (i % 2) * 10;
      P.rect(hx, hy, 46, 42, houseCols[i]).tri(hx - 4, hy, hx + 23, hy - 22, hx + 50, hy, "#7a3b3b");
      P.rect(hx + 8, hy + 10, 10, 12, "#fff2b0").rect(hx + 28, hy + 10, 10, 12, "#ffe9a0")
       .rect(hx + 18, hy + 24, 11, 18, "#5a3a2a");
    }
    // lighthouse (stripe recolours)
    P.poly([[48, 332], [58, 168], [88, 168], [98, 332]], "#f4ead8");
    P.poly([[54, 262], [92, 262], [95, 300], [51, 300]], A("lighthouse") ? "#1f9e9a" : "#d64545");
    P.poly([[57, 196], [89, 196], [91, 228], [55, 228]], "#d64545");
    P.rect(56, 140, 34, 30, "#33475e").rect(63, 146, 20, 18, "#ffe98a")
     .tri(50, 140, 73, 116, 96, 140, "#22344a").circ(73, 112, 5, "#d64545");
    P.glow(73, 155, 55, "rgba(255,230,140,.5)");
    P.rect(65, 302, 16, 30, "#5a3a2a");
    // sea
    P.rect(0, 322, 590, 112, P.grad(0, 322, 0, 434, [[0, "#3d7ea6"], [1, "#1f4e6e"]]));
    for (let i = 0; i < 46; i++) {
      const x = P.rnd(i, 3) * 580, y = 332 + P.rnd(i, 4) * 92;
      P.line(x, y, x + 14 + P.rnd(i, 5) * 20, y, "rgba(255,240,200,.4)", 2.4);
    }
    P.ellipse(468, 352, 60, 7, "rgba(255,210,120,.45)").ellipse(468, 386, 42, 6, "rgba(255,210,120,.35)");
    // boats; the red one drifts (moved lie)
    const boat = (x, y, hull, sail) => {
      P.poly([[x - 42, y], [x + 42, y], [x + 28, y + 22], [x - 28, y + 22]], hull);
      P.line(x, y, x, y - 58, "#5a3a2a", 4);
      P.tri(x + 3, y - 56, x + 3, y - 6, x + 36, y - 6, sail);
      P.tri(x - 3, y - 48, x - 3, y - 6, x - 28, y - 6, "#f4ead8");
      P.ellipse(x, y + 27, 40, 5, "rgba(255,255,255,.3)");
    };
    boat(A("boat") ? 312 : 248, 356, "#c94f4f", "#fff6e0");
    boat(430, 392, "#2e7d6b", "#ffe3a3");
    boat(140, 398, "#e0a458", "#f7e8ff");
    // buoys; one appears
    const buoy = (x, y) => { P.circ(x, y, 13, "#e8553f").rect(x - 13, y - 4, 26, 8, "#fff3e0")
                               .circ(x, y - 15, 5, "#ffd166"); };
    buoy(178, 424); buoy(352, 420);
    if (A("buoy")) buoy(502, 416);
    // pier
    P.rect(0, 432, 590, 68, "#8a5f43");
    for (let i = 0; i < 9; i++) P.line(i * 72, 432, i * 72, 500, "rgba(60,35,20,.5)", 3);
    P.rect(0, 432, 590, 8, "#a97a55");
    for (let i = 0; i < 7; i++) P.rect(28 + i * 88, 440, 12, 60, "#6e4a33");
    // crates; one vanishes
    const crate = (x, y) => { P.rrect(x - 24, y - 22, 48, 44, 4, "#c98d54")
      .line(x - 24, y - 22, x + 24, y + 22, "#8a5f33", 3).line(x + 24, y - 22, x - 24, y + 22, "#8a5f33", 3)
      .rrect(x - 24, y - 22, 48, 44, 4, "rgba(0,0,0,0)"); };
    crate(150, 456); crate(282, 460);
    if (!A("crate")) crate(208, 452);
    // barrels + rope coil + fish basket
    P.rrect(322, 438, 34, 46, 9, "#7a4f30").line(322, 452, 356, 452, "#54371f", 4).line(322, 470, 356, 470, "#54371f", 4);
    P.ring(52, 468, 20, "#d9b878", 6).ring(52, 468, 11, "#c4a35e", 5);
    // lantern (moved lie)
    const lx = A("lantern") ? 456 : 386;
    P.glow(lx, 440, 52, "rgba(255,190,90,.55)");
    P.rrect(lx - 13, 420, 26, 36, 5, "#33475e").rrect(lx - 8, 426, 16, 24, 4, "#ffdf8e")
     .arc(lx, 420, 9, Math.PI, 0, "#33475e", 3.4);
    // flag pole (flag recolours)
    P.line(528, 432, 528, 262, "#5a3a2a", 5).circ(528, 258, 6, "#ffd166");
    P.poly([[528, 266], [572, 280], [528, 298]], A("flag") ? "#2e9e6b" : "#e8553f");
    P.star(542, 281, 7, "#fff6e0");
    // starfish appears
    if (A("starfish")) P.star(118, 472, 17, "#ff9e57").circ(118, 472, 4, "#e07b39");
    P.star(520, 474, 13, "#ffb37a");
  },
};

export const BAKERY = {
  id: "bakery",
  diffs: [
    d("awning", "recoloured", 295, 72, 38, "an awning stripe changed colour"),
    d("sign", "vanished", 295, 140, 44, "a letter vanished from the sign"),
    d("croissant", "vanished", 172, 326, 34, "a croissant vanished"),
    d("cherry", "appeared", 438, 288, 32, "a cherry appeared on the cake"),
    d("cat", "moved", 118, 392, 44, "the cat moved", 212, 392),
    d("jar", "resized", 330, 238, 38, "a jam jar grew"),
    d("balloon", "recoloured", 532, 168, 36, "a balloon changed colour"),
    d("loaf", "appeared", 300, 414, 36, "an extra loaf appeared"),
    d("lamp", "moved", 466, 128, 38, "the hanging lamp moved", 392, 128),
  ],
  paint(P, alt) {
    const A = (id) => alt.has(id);
    P.rect(0, 0, 590, 500, P.grad(0, 0, 0, 500, [[0, "#f7e3c2"], [1, "#eecfa3"]]));
    for (let i = 0; i < 8; i++) P.line(0, 60 + i * 58, 590, 60 + i * 58, "rgba(180,130,80,.18)", 2);
    // window left with curtains
    P.rrect(28, 178, 118, 140, 8, "#8a5f43").rrect(38, 188, 98, 120, 5, "#bfe3f2");
    P.poly([[38, 188], [76, 188], [58, 308], [38, 308]], "#d66a7a");
    P.poly([[136, 188], [98, 188], [116, 308], [136, 308]], "#d66a7a");
    P.cloud(88, 232, 24, "rgba(255,255,255,.9)").circ(112, 210, 13, "#ffdf8e");
    P.line(87, 188, 87, 308, "#8a5f43", 5);
    // awning; one stripe recolours
    for (let i = 0; i < 10; i++) {
      const x = i * 59;
      let c = i % 2 ? "#f6ead2" : "#c94f5e";
      if (i === 5 && A("awning")) c = "#2e8e9e";
      P.poly([[x, 34], [x + 59, 34], [x + 52, 104], [x + 7, 104]], c);
      P.arc(x + 29.5, 104, 22.5, 0, Math.PI, c, 13);
    }
    P.rect(0, 22, 590, 14, "#7a3b3b");
    // sign; a letter vanishes
    P.rrect(178, 118, 234, 46, 10, "#5a3a2a").rrect(186, 125, 218, 32, 7, "#f9efdb");
    P.text(A("sign") ? "B A K E Y" : "B A K E R Y", 295, 142, 27, "#8a4a2a");
    // hanging lamp (moved lie)
    const lampX = A("lamp") ? 392 : 466;
    P.line(lampX, 104, lampX, 118, "#5a3a2a", 3);
    P.glow(lampX, 140, 58, "rgba(255,200,100,.55)");
    P.tri(lampX - 24, 146, lampX + 24, 146, lampX, 116, "#2e7d6b").circ(lampX, 150, 9, "#ffe98a");
    // balloons; one recolours
    const balloon = (x, y, c) => { P.ellipse(x, y, 24, 30, c).tri(x - 5, y + 30, x + 5, y + 30, x, y + 38, c)
      .arc(x + 6, y + 58, 16, Math.PI * 0.4, Math.PI * 1.15, "#8a6a4a", 2)
      .ellipse(x - 8, y - 11, 7, 11, "rgba(255,255,255,.5)", -0.4); };
    balloon(532, 168, A("balloon") ? "#3f7fd6" : "#e8553f");
    balloon(492, 206, "#f2b84b"); balloon(556, 224, "#7ac74f");
    // shelf with jars; one jar grows
    P.rect(168, 262, 300, 12, "#8a5f43");
    const jar = (x, s, c) => { P.rrect(x - 17 * s, 262 - 52 * s, 34 * s, 52 * s, 7, "rgba(220,240,245,.85)")
      .rrect(x - 13 * s, 262 - 40 * s, 26 * s, 36 * s, 5, c)
      .rrect(x - 18 * s, 262 - 60 * s, 36 * s, 11 * s, 4, "#c94f5e"); };
    jar(205, 1, "#e88bb0"); jar(262, 1, "#f2a541");
    jar(330, A("jar") ? 1.45 : 1, "#c0392b");
    jar(398, 1, "#7ac74f"); jar(448, 0.9, "#8e6cc9");
    // cake stand; a cherry appears
    P.rect(168, 356, 330, 12, "#8a5f43");
    P.line(438, 356, 438, 330, "#9a9a9a", 6).ellipse(438, 330, 52, 9, "#d9d9e2");
    P.rrect(398, 292, 80, 38, 8, "#f6c9d8").rrect(398, 292, 80, 14, 7, "#fff6fa");
    for (let i = 0; i < 5; i++) P.arc(406 + i * 17, 308, 8, 0, Math.PI, "#fff6fa", 7);
    P.circ(416, 286, 8, "#c0392b").circ(460, 286, 8, "#c0392b");
    if (A("cherry")) { P.circ(438, 282, 11, "#e0244e").line(438, 272, 448, 258, "#2e7d4f", 3)
      .circ(434, 278, 3.4, "#ffd9e2"); }
    // croissant tray; one vanishes
    P.ellipse(215, 342, 88, 15, "#c9a35e");
    const croissant = (x, y) => { P.arc(x, y, 20, Math.PI * 0.15, Math.PI * 0.95, "#d98e3f", 15)
      .arc(x, y, 20, Math.PI * 0.15, Math.PI * 0.95, "#b96f28", 3); };
    croissant(150, 330); croissant(222, 324); croissant(272, 332);
    if (!A("croissant")) croissant(186, 338);
    // muffins + pretzel row
    for (let i = 0; i < 3; i++) {
      const x = 322 + i * 38;
      P.poly([[x - 14, 356], [x + 14, 356], [x + 10, 330], [x - 10, 330]], "#e88bb0");
      P.circ(x, 328, 15, "#a5662e").circ(x - 5, 322, 3, "#5a3a1e").circ(x + 6, 330, 3, "#5a3a1e");
    }
    // counter
    P.rect(0, 428, 590, 72, "#7a4f30").rect(0, 420, 590, 14, "#a97a55");
    for (let i = 0; i < 6; i++) P.rrect(24 + i * 96, 444, 72, 42, 6, "#8a5f43");
    // loaves on counter; an extra appears
    const loaf = (x, y, c = "#d98e3f") => { P.ellipse(x, y, 34, 19, c)
      .line(x - 16, y - 10, x - 8, y + 2, "#b96f28", 3.4).line(x - 2, y - 13, x + 6, y - 1, "#b96f28", 3.4)
      .line(x + 12, y - 10, x + 20, y + 2, "#b96f28", 3.4); };
    loaf(392, 404); loaf(466, 406, "#c47b33"); loaf(540, 404);
    if (A("loaf")) loaf(300, 410, "#e8a85a");
    // cat (moved lie)
    const cx = A("cat") ? 212 : 118;
    P.shadow(cx, 424, 44, 8);
    P.ellipse(cx, 402, 38, 24, "#4a4a5e").circ(cx + 32, 384, 19, "#4a4a5e");
    P.tri(cx + 19, 372, cx + 26, 352, cx + 33, 370, "#4a4a5e");
    P.tri(cx + 36, 370, cx + 45, 352, cx + 50, 372, "#4a4a5e");
    P.circ(cx + 26, 382, 3.4, "#ffd166").circ(cx + 40, 382, 3.4, "#ffd166");
    P.arc(cx - 40, 396, 22, Math.PI * 0.9, Math.PI * 1.85, "#4a4a5e", 9);
    P.line(cx + 24, 392, cx + 44, 392, "#f2b8c6", 2.6);
    // menu board + plant
    P.rrect(508, 300, 68, 104, 6, "#33413a");
    P.text("MENU", 542, 320, 15, "#f6ead2");
    for (let i = 0; i < 4; i++) P.line(520, 342 + i * 16, 564 - (i % 2) * 12, 342 + i * 16, "#cfe3d4", 3.4);
    P.poly([[34, 420], [78, 420], [70, 378], [42, 378]], "#c96a4a");
    for (let i = 0; i < 6; i++) P.leaf(56 + Math.sin(i * 2.2) * 20, 352 - (i % 3) * 16, 17, i % 2 ? "#3f9e57" : "#57b96e", i * 0.9);
  },
};

export const LIBRARY = {
  id: "library",
  diffs: [
    d("moon", "resized", 295, 92, 40, "the moon shrank"),
    d("star", "appeared", 372, 66, 30, "a bright star appeared"),
    d("book", "vanished", 92, 214, 34, "a book vanished"),
    d("globe", "recoloured", 486, 322, 42, "the globe changed colour"),
    d("owl", "moved", 148, 118, 38, "the owl moved", 222, 118),
    d("clock", "vanished", 478, 104, 36, "the clock lost a hand"),
    d("rug", "recoloured", 295, 458, 52, "the rug changed colour"),
    d("potion", "appeared", 392, 392, 32, "a potion bottle appeared"),
    d("ladder", "moved", 74, 348, 46, "the ladder moved", 138, 348),
  ],
  paint(P, alt) {
    const A = (id) => alt.has(id);
    P.rect(0, 0, 590, 500, P.grad(0, 0, 0, 500, [[0, "#1d3448"], [1, "#2c4a5e"]]));
    for (let i = 0; i < 26; i++) P.circ(P.rnd(i, 7) * 590, P.rnd(i, 8) * 180, 1.6, "rgba(255,244,200,.35)");
    // arched window, moon (resized), stars (one appears)
    P.rrect(222, 26, 146, 196, 70, "#6e4a33").rrect(234, 38, 122, 172, 58, "#10263e");
    for (let i = 0; i < 22; i++) P.circ(244 + P.rnd(i, 9) * 102, 52 + P.rnd(i, 10) * 140, 2, "#ffeeb8");
    const mr = A("moon") ? 17 : 30;
    P.glow(295, 92, 80, "rgba(255,240,190,.4)");
    P.circ(295, 92, mr, "#f7e8b8").circ(295 + mr * 0.42, 92 - mr * 0.3, mr * 0.82, "#10263e");
    if (A("star")) P.star(372, 66, 17, "#ffe98a").glow(372, 66, 42, "rgba(255,230,140,.6)");
    P.line(295, 38, 295, 210, "#6e4a33", 6).line(234, 128, 356, 128, "#6e4a33", 6);
    // bookshelves both sides; one book vanishes
    const shelf = (x, y, w, seed) => {
      P.rect(x - 6, y + 52, w + 12, 10, "#6e4a33");
      let bx = x;
      for (let i = 0; bx < x + w - 12; i++) {
        const bw = 13 + P.rnd(i, seed) * 9, bh = 40 + P.rnd(i, seed + 1) * 13;
        const cols = ["#c94f4f", "#2e7d6b", "#e0a458", "#5b7fb8", "#8e6cc9", "#d66a9e", "#4f9e57"];
        if (!(seed === 21 && i === 3 && A("book")))
          P.rrect(bx, y + 52 - bh, bw, bh, 2, cols[(i + seed) % cols.length])
           .rect(bx + 2, y + 58 - bh, bw - 4, 4, "rgba(255,240,200,.65)");
        bx += bw + 2.5;
      }
    };
    shelf(24, 150, 168, 21); shelf(24, 232, 168, 31); shelf(24, 314, 168, 41);
    shelf(398, 150, 168, 51); shelf(398, 232, 168, 61);
    P.rect(16, 140, 184, 8, "#54371f").rect(390, 140, 184, 8, "#54371f");
    // owl (moved lie) on the left shelf top
    const ox = A("owl") ? 222 : 148;
    P.ellipse(ox, 118, 21, 26, "#8a5f43").ellipse(ox, 128, 13, 16, "#e8d5b0");
    P.circ(ox - 8, 106, 8.5, "#fff6e0").circ(ox + 8, 106, 8.5, "#fff6e0");
    P.circ(ox - 8, 106, 3.6, "#22344a").circ(ox + 8, 106, 3.6, "#22344a");
    P.tri(ox - 4, 114, ox + 4, 114, ox, 121, "#e0a458");
    P.tri(ox - 19, 96, ox - 12, 82, ox - 6, 95, "#6e4a33").tri(ox + 19, 96, ox + 12, 82, ox + 6, 95, "#6e4a33");
    // clock; a hand vanishes
    P.circ(478, 104, 34, "#f4ead8").ring(478, 104, 34, "#6e4a33", 7);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      P.circ(478 + Math.cos(a) * 26, 104 + Math.sin(a) * 26, i % 3 ? 1.8 : 3, "#5a3a2a");
    }
    P.line(478, 104, 478 + 13, 104 - 13, "#33475e", 5);
    if (!A("clock")) P.line(478, 104, 478 - 5, 104 - 23, "#c94f4f", 4);
    P.circ(478, 104, 4.4, "#33475e");
    // telescope centre
    P.line(262, 414, 228, 478, "#6e4a33", 8).line(262, 414, 296, 478, "#6e4a33", 8)
     .line(262, 414, 262, 478, "#54371f", 7);
    P.ctx.save(); P.ctx.translate(272, 368); P.ctx.rotate(-0.62);
    P.rrect(-14, -86, 28, 104, 9, "#c9a35e").rrect(-17, -96, 34, 22, 7, "#8a6a2e")
     .rrect(-11, 12, 22, 26, 6, "#5b7fb8");
    P.ctx.restore();
    P.circ(240, 306, 10, "#ffe98a");
    // globe (recolours)
    P.shadow(486, 402, 46, 9);
    P.line(486, 372, 486, 398, "#6e4a33", 8).ellipse(486, 402, 34, 8, "#54371f");
    P.circ(486, 322, 46, A("globe") ? "#e07b39" : "#3f7fb8");
    P.ellipse(466, 306, 20, 13, A("globe") ? "#7ac74f" : "#57b96e", 0.5)
     .ellipse(508, 338, 17, 11, A("globe") ? "#7ac74f" : "#57b96e", -0.4)
     .ellipse(492, 292, 11, 7, A("globe") ? "#a8d97a" : "#8fd49a", 0.2);
    P.arc(486, 322, 52, Math.PI * 0.65, Math.PI * 1.75, "#c9a35e", 5);
    // ladder (moved lie)
    const lx = A("ladder") ? 138 : 74;
    P.line(lx - 24, 478, lx - 12, 252, "#a97a55", 8).line(lx + 24, 478, lx + 36, 252, "#a97a55", 8);
    for (let i = 0; i < 6; i++) {
      const t = i / 5, y = 458 - t * 188;
      P.line(lx - 22 + t * 11, y, lx + 26 + t * 9, y, "#c98d54", 7);
    }
    // desk with candle, open book, potion appears
    P.rect(330, 420, 170, 14, "#6e4a33").rect(342, 434, 14, 48, "#54371f").rect(474, 434, 14, 48, "#54371f");
    P.poly([[356, 420], [398, 408], [398, 392], [356, 402]], "#f6ead2");
    P.poly([[440, 420], [398, 408], [398, 392], [440, 402]], "#efe0c2");
    for (let i = 0; i < 3; i++) {
      P.line(364, 404 + i * 5, 390, 398 + i * 5, "#9a8a6a", 2);
      P.line(406, 398 + i * 5, 432, 404 + i * 5, "#9a8a6a", 2);
    }
    P.glow(462, 382, 54, "rgba(255,190,90,.6)");
    P.rrect(454, 388, 16, 32, 4, "#f4ead8").ellipse(462, 380, 7, 12, "#ffb84d")
     .ellipse(462, 384, 3.6, 7, "#fff0b8");
    if (A("potion")) {
      P.glow(392, 392, 40, "rgba(120,255,190,.45)");
      P.circ(392, 400, 17, "#2ee6a8").rrect(386, 372, 12, 16, 3, "#2ee6a8")
       .rrect(384, 366, 16, 8, 3, "#c9a35e").circ(386, 396, 4, "#d8fff0").circ(398, 406, 3, "#d8fff0");
    }
    // rug (recolours) + floor
    P.rect(0, 482, 590, 18, "#24384a");
    const rug = A("rug") ? "#1f7d7a" : "#a83a4e", rug2 = A("rug") ? "#57c2b8" : "#e88b9e";
    P.ellipse(295, 462, 190, 30, rug).ellipse(295, 462, 150, 21, rug2).ellipse(295, 462, 104, 13, rug);
    for (let i = 0; i < 9; i++) P.star(150 + i * 36, 462, 6, "#ffe9a0");
    // telescope tripod feet over the rug, so the tube never floats
    P.line(262, 414, 224, 478, "#6e4a33", 8).line(262, 414, 300, 478, "#6e4a33", 8)
     .circ(262, 414, 10, "#54371f");
  },
};
