/**
 * Generated line drawing for a project that has no photo yet. The same seed
 * always draws the same buildings, so server and browser output match.
 */
function random(seed) {
  let state = [...seed].reduce((n, c) => (n * 31 + c.charCodeAt(0)) >>> 0, 7);
  return (min, max) => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return min + Math.floor((state / 4294967296) * (max - min + 1));
  };
}

const GROUND = 196;

export default function ProjectArt({ seed, className = '' }) {
  const next = random(seed);
  const count = next(2, 3);
  const widths = Array.from({ length: count }, () => next(3, 4) * 14 + 6);
  const total = widths.reduce((a, b) => a + b, 0) + (count - 1) * 4;
  let x = (200 - total) / 2;

  const towers = widths.map((width) => {
    const floors = next(5, 10);
    const tower = { x, width, floors, top: GROUND - floors * 12 - 6, roof: next(0, 2) };
    x += width + 4;
    return tower;
  });

  return (
    <svg viewBox="0 0 200 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className={className}>
      <rect width="200" height="300" fill="var(--color-brand-blue)" />
      <circle cx={next(40, 160)} cy={next(55, 85)} r={next(20, 32)} fill="#fff" opacity="0.12" />
      <g stroke="#fff" strokeWidth="0.8" fill="none">
        {towers.map((t) => (
          <g key={t.x}>
            <rect x={t.x} y={t.top} width={t.width} height={GROUND - t.top} fill="var(--color-brand-blue)" />
            {t.roof === 1 && <path d={`M${t.x} ${t.top}L${t.x + t.width / 2} ${t.top - 14}L${t.x + t.width} ${t.top}`} />}
            {t.roof === 2 && <rect x={t.x + 8} y={t.top - 8} width={t.width - 16} height="8" />}
            {Array.from({ length: t.floors }, (_, floor) =>
              Array.from({ length: Math.floor((t.width - 6) / 14) }, (_, column) => (
                <rect
                  key={`${floor}-${column}`}
                  x={t.x + 7 + column * 14}
                  y={t.top + 6 + floor * 12}
                  width="7"
                  height="7"
                  opacity="0.55"
                />
              ))
            )}
          </g>
        ))}
        <path d={`M10 ${GROUND}H190`} />
      </g>
    </svg>
  );
}
