{
  /* ---------- Aisle: rows of linear fixtures in perspective ---------- */
  const svg = document.getElementById('aisle');
  const NS = 'http://www.w3.org/2000/svg';
  const COLS = [-2.5, -1.5, -0.5, 0.5, 1.5, 2.5];
  const ROWS = 22, LEN = 0.7, HALF_W = 0.06;
  // deterministic colour pattern: green-led, some blue, some off, one glow
  const pick = (r, c) => {
    if (r === 4 && c === 2) return '#ffd23f';
    const n = (r * 7 + c * 13 + ((r * c) % 5)) % 20;
    if (n < 12) return '#39b54a';
    if (n < 16) return '#0071bc';
    return '#2c4e6e';
  };
  const draw = () => {
    const W = svg.clientWidth, H = svg.clientHeight;
    if (!W || !H) return;
    const wide = W >= 900 && H > 400;
    const vx = W * (wide ? 0.7 : 0.5), vy = H * (wide ? 0.5 : 0.5);
    const f = H * (wide ? 0.9 : 0.85);
    const P = (x, z, s) => [vx + f * x / z, vy + s * f / z];
    let out = '';
    const scene = (s, flip) => {
      let g = '';
      for (let z = 1; z <= ROWS + 2; z++) {
        const [x1, y] = P(-6, z, s), [x2] = P(6, z, s);
        g += `<line x1="${x1.toFixed(1)}" y1="${y.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y.toFixed(1)}" stroke="#15395b" stroke-width="${Math.max(.6, 3 / z).toFixed(2)}"/>`;
      }
      for (let r = ROWS - 1; r >= 0; r--) {
        const z0 = 1.6 + r, z1 = z0 + LEN;
        COLS.forEach((x, c) => {
          const a = P(x - HALF_W, z0, s), b = P(x + HALF_W, z0, s), d = P(x + HALF_W, z1, s), e = P(x - HALF_W, z1, s);
          if (Math.abs(b[0] - a[0]) < .4) return;
          const pts = [a, b, d, e].map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ');
          const delay = flip ? '' : ` style="animation-delay:${(r * 35 + c * 12)}ms"`;
          g += `<polygon class="${flip ? '' : 'fx'}"${delay} points="${pts}" fill="${pick(r, c)}"/>`;
        });
      }
      return g;
    };
    out += scene(-1, false);
    out += `<g opacity="0.22">${scene(1, true)}</g>`;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.innerHTML = out;
  };
  const ro = new ResizeObserver(draw);
  ro.observe(svg);

  document.getElementById('yr').textContent = new Date().getFullYear();
}
