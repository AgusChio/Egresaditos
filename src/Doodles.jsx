const trazo = { stroke: "#2b2b2b", strokeWidth: 4, strokeLinecap: "round", strokeLinejoin: "round" };

export function Sol({ className }) {
  const rayos = Array.from({ length: 12 }, (_, i) => i * 30);
  return (
    <svg className={className} viewBox="0 0 200 200" aria-hidden="true">
      <g className="sol-rayos">
        {rayos.map((a) => (
          <path
            key={a}
            d="M100 18 Q106 30 100 40"
            fill="none"
            {...trazo}
            stroke="#f59e0b"
            strokeWidth="7"
            transform={`rotate(${a} 100 100)`}
          />
        ))}
      </g>
      <circle cx="100" cy="100" r="48" fill="#ffd23f" {...trazo} />
      <circle cx="82" cy="94" r="5" fill="#2b2b2b" />
      <circle cx="118" cy="94" r="5" fill="#2b2b2b" />
      <circle cx="74" cy="110" r="7" fill="#ff8fab" opacity=".7" />
      <circle cx="126" cy="110" r="7" fill="#ff8fab" opacity=".7" />
      <path d="M80 112 Q100 132 120 112" fill="none" {...trazo} />
    </svg>
  );
}

export function Arcoiris({ className }) {
  const colores = ["#ef4444", "#f97316", "#facc15", "#22c55e", "#3b82f6", "#8b5cf6"];
  return (
    <svg className={className} viewBox="-4 0 312 160" aria-hidden="true">
      {colores.map((c, i) => (
        <path
          key={c}
          d={`M${20 + i * 14} 150 A${130 - i * 14} ${130 - i * 14} 0 0 1 ${280 - i * 14} 150`}
          fill="none"
          stroke={c}
          strokeWidth="14"
          strokeLinecap="round"
        />
      ))}
      <Nube x={0} y={112} />
      <Nube x={230} y={112} />
    </svg>
  );
}

function Nube({ x, y }) {
  return (
    <path
      transform={`translate(${x} ${y})`}
      d="M10 40 Q0 40 2 28 Q4 16 18 18 Q22 2 40 6 Q56 0 62 16 Q76 14 74 30 Q76 42 62 42 Z"
      fill="#fff"
      {...trazo}
      strokeWidth="3.5"
    />
  );
}

export function NubeSuelta({ className }) {
  return (
    <svg className={className} viewBox="0 0 80 50" aria-hidden="true">
      <Nube x={2} y={2} />
    </svg>
  );
}

export function Birrete({ className }) {
  return (
    <svg className={className} viewBox="0 0 120 100" aria-hidden="true">
      <path d="M30 48 L30 70 Q60 86 90 70 L90 48" fill="#1e3a8a" {...trazo} />
      <path d="M8 38 L60 16 L112 38 L60 60 Z" fill="#1e40af" {...trazo} />
      <path d="M60 38 L98 50 L98 74" fill="none" {...trazo} stroke="#facc15" strokeWidth="4" />
      <circle cx="98" cy="78" r="6" fill="#facc15" {...trazo} strokeWidth="3" />
    </svg>
  );
}

export function Globo({ color = "#ef4444", className, style }) {
  return (
    <svg className={className} style={style} viewBox="0 0 60 130" aria-hidden="true">
      <path d="M30 78 Q22 95 32 108 Q40 120 28 128" fill="none" {...trazo} strokeWidth="2.5" />
      <ellipse cx="30" cy="38" rx="24" ry="30" fill={color} {...trazo} strokeWidth="3.5" />
      <path d="M26 68 L34 68 L30 76 Z" fill={color} {...trazo} strokeWidth="3" />
      <path d="M18 24 Q20 16 28 14" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".8" />
    </svg>
  );
}

export function Estrella({ color = "#facc15", className, style }) {
  return (
    <svg className={className} style={style} viewBox="0 0 50 50" aria-hidden="true">
      <path
        d="M25 4 L31 18 L46 19 L34 29 L38 44 L25 36 L12 44 L16 29 L4 19 L19 18 Z"
        fill={color}
        {...trazo}
        strokeWidth="3"
      />
    </svg>
  );
}

export function Corazon({ color = "#ff6b9d", className, style }) {
  return (
    <svg className={className} style={style} viewBox="0 0 50 46" aria-hidden="true">
      <path
        d="M25 42 Q4 28 5 15 Q6 4 16 4 Q23 4 25 12 Q27 4 34 4 Q44 4 45 15 Q46 28 25 42 Z"
        fill={color}
        {...trazo}
        strokeWidth="3"
      />
    </svg>
  );
}

export function Banderines({ className }) {
  const colores = ["#ef4444", "#facc15", "#3b82f6", "#22c55e", "#f97316", "#ec4899", "#8b5cf6"];
  const n = 14;
  return (
    <svg className={className} viewBox="0 0 700 70" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 8 Q350 40 700 8" fill="none" {...trazo} strokeWidth="3" />
      {Array.from({ length: n }, (_, i) => {
        const x = 25 + i * 48;
        const t = x / 700;
        const y = 8 + 64 * t * (1 - t);
        return (
          <path
            key={i}
            d={`M${x - 16} ${y} L${x + 16} ${y} L${x} ${y + 34} Z`}
            fill={colores[i % colores.length]}
            {...trazo}
            strokeWidth="3"
          />
        );
      })}
    </svg>
  );
}
