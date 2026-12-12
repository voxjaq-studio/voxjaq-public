/*
 * Line illustrations of the two services. They explain what each service
 * does (a responsive layout; a 2D plan becoming a 3D volume) rather than
 * decorate, and stay crisp at any size.
 */

const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, vectorEffect: 'non-scaling-stroke' };

export function PlanTo3D({ className, title = 'A 2D floor plan extruded into a 3D building model' }) {
  // Isometric helpers: x to the right-down, y to the left-down, z up.
  const iso = (x, y, z = 0) => [300 + (x - y) * 0.866 * 1, 250 + (x + y) * 0.5 - z];
  const pt = (x, y, z) => iso(x, y, z).join(',');
  const poly = (pts, z) => pts.map(([x, y]) => pt(x, y, z)).join(' ');
  const outline = [
    [0, 0], [180, 0], [180, 110], [110, 110], [110, 160], [0, 160],
  ];
  const H = 120;
  return (
    <svg viewBox="0 0 600 460" className={className} role="img" aria-label={title}>
      <title>{title}</title>
      {/* Plan grid on the ground plane */}
      <g style={{ ...stroke, strokeWidth: 1, opacity: 0.18 }}>
        {Array.from({ length: 9 }, (_, i) => (
          <line key={`a${i}`} x1={iso(-20 + i * 30, -20)[0]} y1={iso(-20 + i * 30, -20)[1]} x2={iso(-20 + i * 30, 220)[0]} y2={iso(-20 + i * 30, 220)[1]} />
        ))}
        {Array.from({ length: 9 }, (_, i) => (
          <line key={`b${i}`} x1={iso(-20, -20 + i * 30)[0]} y1={iso(-20, -20 + i * 30)[1]} x2={iso(220, -20 + i * 30)[0]} y2={iso(220, -20 + i * 30)[1]} />
        ))}
      </g>
      {/* Floor plan (ground) with interior walls */}
      <polygon points={poly(outline, 0)} style={{ ...stroke, strokeDasharray: '4 4', opacity: 0.55 }} />
      <g style={{ ...stroke, opacity: 0.55 }}>
        <polyline points={`${pt(90, 0, 0)} ${pt(90, 70, 0)}`} />
        <polyline points={`${pt(0, 90, 0)} ${pt(60, 90, 0)}`} />
      </g>
      {/* Extruded volume */}
      <g style={stroke}>
        {outline.map(([x, y], i) => (
          <line key={i} x1={iso(x, y, 0)[0]} y1={iso(x, y, 0)[1]} x2={iso(x, y, H)[0]} y2={iso(x, y, H)[1]} />
        ))}
        <polygon points={poly(outline, H)} />
      </g>
      {/* Roof plane highlighted in emerald */}
      <polygon points={poly(outline, H)} fill="var(--emerald)" opacity="0.12" />
      <polyline points={`${pt(0, 160, H)} ${pt(0, 0, H)} ${pt(180, 0, H)}`} fill="none" stroke="var(--emerald)" strokeWidth="2.5" />
      {/* Dimension marker */}
      <g style={{ ...stroke, strokeWidth: 1 }} opacity="0.6">
        <line x1={iso(195, 0, 0)[0]} y1={iso(195, 0, 0)[1]} x2={iso(195, 0, H)[0]} y2={iso(195, 0, H)[1]} />
      </g>
    </svg>
  );
}

export function ResponsiveLayout({ className, title = 'A website layout adapting from desktop to mobile' }) {
  const accent = { fill: 'var(--emerald)' };
  const block = { fill: 'currentColor', opacity: 0.12 };
  return (
    <svg viewBox="0 0 600 420" className={className} role="img" aria-label={title}>
      <title>{title}</title>
      {/* Desktop frame */}
      <g style={stroke}>
        <rect x="20" y="30" width="440" height="300" />
        <line x1="20" y1="58" x2="460" y2="58" />
      </g>
      <circle cx="36" cy="44" r="4" style={stroke} />
      <circle cx="50" cy="44" r="4" style={stroke} />
      <rect x="44" y="80" width="40" height="8" {...accent} />
      <rect x="44" y="98" width="210" height="18" style={block} />
      <rect x="44" y="122" width="170" height="18" style={block} />
      <rect x="44" y="152" width="190" height="6" style={block} />
      <rect x="44" y="164" width="160" height="6" style={block} />
      <rect x="44" y="186" width="70" height="22" {...accent} />
      <rect x="290" y="80" width="146" height="128" style={stroke} />
      <line x1="290" y1="80" x2="436" y2="208" style={{ ...stroke, opacity: 0.3 }} />
      <line x1="436" y1="80" x2="290" y2="208" style={{ ...stroke, opacity: 0.3 }} />
      {[44, 176, 308].map((x) => (
        <g key={x}>
          <rect x={x} y="232" width="128" height="74" style={stroke} />
          <rect x={x + 12} y="246" width="60" height="6" style={block} />
          <rect x={x + 12} y="258" width="90" height="6" style={block} />
        </g>
      ))}
      {/* Mobile frame */}
      <g style={stroke}>
        <rect x="430" y="140" width="150" height="260" fill="var(--offwhite)" />
        <line x1="430" y1="166" x2="580" y2="166" />
      </g>
      <rect x="446" y="182" width="28" height="6" {...accent} />
      <rect x="446" y="196" width="112" height="12" style={block} />
      <rect x="446" y="212" width="90" height="12" style={block} />
      <rect x="446" y="232" width="118" height="70" style={stroke} />
      <rect x="446" y="314" width="56" height="18" {...accent} />
      <rect x="446" y="346" width="118" height="40" style={stroke} />
      {/* Arrow showing adaptation */}
      <path d="M380 368 h36 m-8 -6 l8 6 l-8 6" style={{ ...stroke, stroke: 'var(--emerald)', strokeWidth: 2 }} />
    </svg>
  );
}
