export function Ticks({ r, count, size }) {
  return Array.from({ length: count }, (_, i) => (
    <path
      key={i}
      transform={`rotate(${(i * 360) / count})`}
      d={`M0 -${r}v${i % 5 ? size * 0.4 : size}`}
    />
  ));
}

export function Rings({ radii }) {
  return radii.map((r) => <circle key={r} r={r} />);
}

export function Target() {
  return (
    <g stroke="currentColor" fill="none">
      <path d="M0-64v27m0 74v27M-64 0h27m74 0h27" />
      <Rings radii={[13, 24, 39, 52]} />
      <circle r="4" fill="currentColor" />
    </g>
  );
}

export function Mark({ className }) {
  return (
    <svg
      className={className}
      width="42"
      height="42"
      viewBox="0 0 48 48"
      aria-hidden="true"
    >
      <path
        fill="currentColor"
        d="M4 42V6h7l13 16-3 8L11 17v25zm40-36v36h-7L24 26l3-8 10 13V6z"
      />
      <path stroke="currentColor" strokeWidth="1.4" d="M15 47 33 1" />
    </svg>
  );
}

function Disc() {
  return (
    <g fill="none" stroke="currentColor">
      <Rings radii={[110, 179, 260, 275, 412]} />
      <Ticks r={275} count={180} size={19} />
      <Ticks r={412} count={120} size={10} />
      {Array.from({ length: 12 }, (_, i) => (
        <path
          key={i}
          transform={`rotate(${i * 30})`}
          d="M0-452v310"
          strokeDasharray="4 6"
        />
      ))}
      <path d="M-470 0h940M0-470v940" />
      <g className="sweep">
        <g transform="rotate(-30) translate(0,-260) scale(.35)">
          <Target />
        </g>
      </g>
    </g>
  );
}

export function Dial() {
  return (
    <svg className="radar" viewBox="-480 -480 960 960" aria-hidden="true">
      <Disc />
    </svg>
  );
}

export function Seal() {
  return (
    <>
      <svg className="drawing" viewBox="0 0 760 460" aria-hidden="true">
        <g transform="translate(380 230) scale(.68)" opacity=".48">
          <Disc />
          <g fill="none" stroke="currentColor">
            <Rings radii={[195, 198]} />
            <Ticks r={190} count={120} size={10} />
            <path d="M-450-125h900m-900 250h900M-132-330v660m264-660v660" />
          </g>
        </g>
      </svg>
      <Mark className="mark" />
    </>
  );
}

export function VitalSigns() {
  const d =
    "M0 20H38l5-3 5 3h7l4 5 5-21 5 31 5-15h7q8-12 15 0h36l4-3 5 3h10l4 5 5-21 5 31 5-15h7q8-12 15 0h23";
  return (
    <svg
      className="pulse"
      aria-hidden="true"
      viewBox="0 0 215 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
    >
      <path d={d} opacity=".55" />
      <path className="trace" d={d} pathLength="100" strokeDasharray="22 78" />
    </svg>
  );
}

export function Rain() {
  // Repeat the same field vertically so the drops loop without a jump.
  return (
    <svg
      className="rain"
      viewBox="0 0 800 500"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      {[0, 1].map((layer) => (
        <g key={layer} transform="skewX(-10)">
          <g className={layer ? "near" : "far"}>
            <g
              id={`drops${layer}`}
              stroke="white"
              strokeWidth={layer ? 0.8 : 0.45}
            >
              {Array.from({ length: layer ? 105 : 240 }, (_, i) => {
                const x = (i * 297.3 + layer * 71) % 900,
                  y = (i * i * 31.59 + i * 91) % 500;
                return (
                  <path
                    key={i}
                    d={`M${x} ${y}v${(layer ? 9 : 4) + (i % 9)}`}
                    opacity={0.035 + (i % 7) * 0.014}
                  />
                );
              })}
            </g>
            <use href={`#drops${layer}`} y="-500" />
          </g>
        </g>
      ))}
    </svg>
  );
}
