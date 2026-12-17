// config.js — the counted promise in the title, and every number the rules use.
// Title counts are derived from these tables, so the cover cannot overclaim.
export const TITLE = "THE CANDLE IS DYING";
export const SUBTITLE = "6 ROOMS · 54 LIES · 5 KINDS OF LIE";
export const TAGLINE = "One picture lies. Find every lie before the candle burns out.";

export const PANEL = { w: 590, h: 500, leftX: 28, rightX: 662, y: 168 };
export const VIEW = { w: 1280, h: 800 };

// The five kinds of lie. Every difference in every room is exactly one of these.
export const KINDS = [
  { id: "vanished",   label: "VANISHED",   icon: "◌", colour: "#7ee0ff", hint: "it was there, now it is gone" },
  { id: "appeared",   label: "APPEARED",   icon: "+", colour: "#ffd166", hint: "it was never there before" },
  { id: "recoloured", label: "RECOLOURED", icon: "◐", colour: "#ff8fab", hint: "same thing, wrong colour" },
  { id: "moved",      label: "MOVED",      icon: "⇄", colour: "#9dff9d", hint: "it crept to a new place" },
  { id: "resized",    label: "RESIZED",    icon: "⤢", colour: "#c3a6ff", hint: "it grew, or it shrank" },
];
export const kindOf = (id) => KINDS.find((k) => k.id === id);

// Six rooms, nine lies each: 54 lies in a full run. Candle time shrinks per room.
export const ROOMS = [
  { id: "harbour",    name: "1 · HARBOUR AT DAWN",      candle: 150, mood: "Gulls, boats and one lying lighthouse." },
  { id: "bakery",     name: "2 · THE BAKERY STALL",     candle: 140, mood: "Warm bread, cold lies." },
  { id: "library",    name: "3 · OBSERVATORY LIBRARY",  candle: 130, mood: "The owl saw everything. It says nothing." },
  { id: "greenhouse", name: "4 · THE GREENHOUSE",       candle: 120, mood: "Something grew here that should not have." },
  { id: "station",    name: "5 · NIGHT TRAIN STATION",  candle: 110, mood: "The last train waits for no liar." },
  { id: "clocktower", name: "6 · THE CLOCKTOWER",       candle: 100, mood: "Every gear counts. So does every lie." },
];
export const LIES_PER_ROOM = 9;
export const TOTAL_LIES = ROOMS.length * LIES_PER_ROOM; // 54

export const SCORE = {
  find: 100,          // per lie found
  streakBonus: 25,    // extra per step of an unbroken streak
  roomClear: 250,     // finishing a room
  candleBonusPerSec: 4, // unburned candle converted at room clear
  hintCost: 150,      // a hint is bought with score...
  hintCandleSecs: 10, // ...and with ten seconds of candle
  wrongCandleSecs: 5, // a wrong click gutters the flame
};
