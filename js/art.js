/* Small drawings, one per unit (the key is the unit number), plus 'end' for the finish screen.
   Each is drawn on a 64x64 grid and always sits on a cream tile, so the colours suit light and dark. */
const ART = (() => {
  const T = '#b5472a', Y = '#f2b632', O = '#6f7d35', D = '#4a2c1d', C = '#fffaf0', S = '#8fb8b5';
  const line = (d, c = D, w = 3) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const fill = (d, c) => `<path d="${d}" fill="${c}"/>`;
  const box = (x, y, w, h, r, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
  const dot = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  return {
    /* two speech bubbles */
    0: fill('M30 26h22a6 6 0 0 1 6 6v12a6 6 0 0 1-6 6h-1v8l-9-8H30a6 6 0 0 1-6-6V32a6 6 0 0 1 6-6z', Y) + fill('M12 8h26a7 7 0 0 1 7 7v14a7 7 0 0 1-7 7H23l-10 9v-9h-1a7 7 0 0 1-7-7V15a7 7 0 0 1 7-7z', T) + dot(18, 18, 2.4, C) + dot(32, 18, 2.4, C) + line('M17 25c4 5 12 5 16 0', C),
    /* coffee cup */
    1: line('M45 30h4a6 6 0 0 1 0 13h-5', T, 4) + fill('M13 26h33v14a12 12 0 0 1-12 12h-9a12 12 0 0 1-12-12z', T) + box(9, 53, 41, 5, 2.5, Y) + line('M22 19c-4-4 4-6 0-11M31 19c-4-4 4-6 0-11', O),
    /* identity card */
    2: box(6, 14, 52, 37, 6, T) + box(11, 21, 19, 24, 3, C) + dot(20.5, 29, 5, D) + fill('M12.500 43a8 8 0 0 1 16 0z', Y) + line('M37 25h15M37 33h15M37 41h9', C),
    /* calendar */
    3: box(9, 12, 46, 44, 7, C) + fill('M16 12h32a7 7 0 0 1 7 7v7H9v-7a7 7 0 0 1 7-7z', T) + line('M21 7v10M43 7v10', D, 4) + [18, 28, 38, 47].map(x => dot(x, 35, 2.6, x === 28 ? T : S)).join('') + dot(38, 46, 5, Y) + dot(18, 46, 2.6, S) + dot(28, 46, 2.6, S),
    /* family */
    4: dot(19, 19, 8, D) + fill('M6 54V42a13 13 0 0 1 26 0v12z', T) + dot(45, 19, 8, Y) + fill('M32 54V42a13 13 0 0 1 26 0v12z', O) + dot(32, 36, 6.500, C) + dot(32, 36, 5.500, D) + fill('M22 56v-5a10 10 0 0 1 20 0v5z', Y),
    /* guitar */
    5: `<g transform="rotate(40 32 32)">${box(29, 1, 6, 32, 2, D)}${box(27, -4, 10, 9, 2, T)}${dot(32, 36, 10, Y)}${dot(32, 50, 14, Y)}${dot(32, 41, 5, D)}${box(25, 53, 14, 3.500, 1.500, T)}${line('M32 6v46', C, 1.500)}</g>`,
    /* orange and slice */
    6: dot(26, 35, 19, '#e58a2b') + fill('M26 17c2-9 10-11 17-9-1 8-9 11-17 9z', O) + line('M26 18c0-3-1-6-3-8', D) + fill('M29 48a15 15 0 0 1 30 0z', T) + fill('M32 48a12 12 0 0 1 24 0z', Y) + line('M44 47V37M44 47l-8-7M44 47l8-7', C, 2),
    /* house */
    7: box(43, 12, 7, 15, 1, D) + fill('M13 29h38v27H13z', C) + fill('M32 8 59 31H5z', T) + box(27, 39, 11, 17, 2, O) + box(17, 36, 7, 8, 1.500, S) + box(41, 36, 7, 8, 1.500, S) + dot(35, 48, 1.200, C) + line('M8 56h48'),
    /* train */
    8: line('M20 50l-7 9M44 50l7 9M16 56h32') + box(13, 7, 38, 44, 10, T) + box(18, 16, 28, 14, 3, S) + box(26, 10, 12, 3, 1.500, C) + box(13, 35, 38, 4, 0, Y) + dot(22, 44, 3, C) + dot(42, 44, 3, C),
    /* alarm clock */
    9: line('M18 54l-5 5M46 54l5 5', D, 4) + dot(15, 15, 7, Y) + dot(49, 15, 7, Y) + dot(32, 35, 23, T) + dot(32, 35, 17, C) + line('M32 24v11l8 5') + dot(32, 35, 2.500, T),
    /* phone with a message */
    10: box(11, 5, 30, 54, 6, D) + box(14, 11, 24, 40, 2, C) + dot(26, 55, 1.800, C) + box(17, 36, 14, 5, 2.500, S) + fill('M29 14h23a5 5 0 0 1 5 5v9a5 5 0 0 1-5 5H39l-7 6v-6h-3a5 5 0 0 1-5-5v-9a5 5 0 0 1 5-5z', T) + dot(33, 23.500, 2, C) + dot(40.500, 23.500, 2, C) + dot(48, 23.500, 2, C),
    /* T-shirt */
    11: fill('M23 9 6 19l6 14 7-3v26h26V30l7 3 6-14L41 9c-2 7-16 7-18 0z', T) + line('M23 9c2 8 16 8 18 0', Y) + box(19, 36, 26, 5, 0, Y) + box(19, 45, 26, 5, 0, C),
    /* camera */
    12: fill('M22 13h20l4 8H18z', D) + box(5, 19, 54, 36, 7, T) + box(5, 30, 54, 5, 0, Y) + dot(32, 37, 13, C) + dot(32, 37, 9, S) + dot(32, 37, 4, D) + dot(51, 25, 2.400, C),
    /* medal */
    end: fill('M17 5h12l7 21-9 5z', O) + fill('M47 5H35l-7 21 9 5z', T) + dot(32, 41, 18, Y) + dot(32, 41, 13, C) + fill('M32 31l3 6.500 7 .8-5.200 4.800 1.400 7L32 46.600 25.800 50l1.400-7L22 38.300l7-.8z', T)
  };
})();
