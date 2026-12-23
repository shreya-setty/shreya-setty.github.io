// Repeatable "random" values. DESIGN.md 18.3: never Math.random() for anything visible.

/** A value from 0 to 1 that is always the same for the same id and salt. */
export function seeded(id, salt = 0) {
  let h = 2166136261 ^ salt;
  for (const c of id) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return ((h >>> 0) % 10000) / 9999; // 0 to 1
}

/** A small repeatable generator (mulberry32) for repeated events, seeded from an id. */
export function generator(id, salt = 0) {
  let a = Math.floor(seeded(id, salt) * 4294967295) >>> 0;
  return function next() {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A value between min and max, repeatable for the id. */
export function between(id, min, max, salt = 0) {
  return min + seeded(id, salt) * (max - min);
}
