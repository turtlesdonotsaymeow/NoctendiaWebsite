import { Rings, Target, Ticks } from "./Instruments";
export default function Cartridge() {
  return (
    <svg className="drawing" viewBox="0 0 760 460" aria-hidden="true">
      <defs>
        <pattern
          id="hatch"
          width="5"
          height="5"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(34)"
        >
          <path d="M0 0V5" stroke="#ecebe4" opacity=".46" strokeWidth="1.4" />
        </pattern>
        <linearGradient id="steel">
          <stop stopColor="#202122" />
          <stop offset=".24" stopColor="#595954" />
          <stop offset=".47" stopColor="#333534" />
          <stop offset="1" stopColor="#161819" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="currentColor">
        <g transform="translate(380 230)" opacity=".23">
          <Rings radii={[170, 218]} />
          <Ticks r={218} count={144} size={14} />
          <path d="M-355 0H355M0 -226V226" strokeDasharray="10 7 1 7" />
        </g>
        <path d="M20 30h20m-10 -10v20m690 -10h20m-10 -10v20M20 430h20m-10 -10v20m690 -10h20m-10 -10v20" />
        <g transform="translate(610 132)">
          <Rings radii={[60, 55, 46, 38, 19, 15]} />
          <Ticks r={55} count={80} size={7} />
          <path
            d="M-76 0h152M0-76v152"
            opacity=".6"
            strokeDasharray="14 4 1 4"
          />
        </g>
        <g transform="translate(139 290) scale(.81)" opacity=".8">
          <Target />
          <Ticks r={48} count={56} size={5} />
        </g>
        <g transform="translate(375 232) rotate(36)" strokeWidth="1.55">
          <path d="M0 -270V270" strokeDasharray="10 7 2 7" opacity=".6" />
          <path
            d="M-65 -209V213M-74-209h58M-74 213h65M-75 -98h24M-75-39h24M-75 144h24M-75 180h24"
            strokeWidth="1"
          />
          <g className="tip">
            <path
              d="M-40-113v-8q0-64 33-88h14q33 24 33 88v8q-40 19-80 0Z"
              fill="url(#steel)"
            />
            <path
              d="M-40-126q40 18 80 0m-80-7q40 18 80 0m-60-66q-18 35-10 79M-9-205q-13 32-10 71M-36-151q36 15 72 0"
              strokeWidth=".85"
            />
            <path
              d="M12-201q28 28 28 78v10l-20 6q6-55-8-94"
              stroke="none"
              fill="url(#hatch)"
            />
            <g className="detail">
              <ellipse cy="-107" rx="40" ry="10" fill="#252728" />
              <ellipse cy="-107" rx="34" ry="7" />
            </g>
          </g>
          <path d="M-44-41L-47 116Q0 140 47 116L44-41Z" fill="url(#steel)" />
          <path d="M14-38V124L46 116 44-41Z" fill="url(#hatch)" stroke="none" />
          <path
            d="M-37-35l-2 154m7-154-2 156m14-150-1 152m36-153 1 153M-46 95q46 22 92 0M-46 103q46 22 92 0"
            strokeWidth=".9"
          />
          <ellipse cy="-41" rx="44" ry="12" fill="#3c3e3d" />
          <ellipse cy="-41" rx="39" ry="9" fill="#181a1a" />
          <path
            d="M-47 116l9 9v7l-9 4v11q47 24 94 0v-11l-9-4v-7l9-9q-47 22-94 0Z"
            fill="url(#steel)"
          />
          <path d="M-38 125q38 20 76 0m-76 7q38 18 76 0m-85 4q47 25 94 0" />
          <g className="primer">
            <path d="M-17 190v20q17 10 34 0v-20" fill="url(#steel)" />
            <ellipse cy="190" rx="17" ry="5" fill="#393b3b" />
            <path d="M-16 205q16 9 32 0" />
          </g>
          <g opacity=".65" strokeWidth="1">
            {Array.from({ length: 14 }, (_, i) => (
              <path
                key={i}
                d={"M-46 " + (90 - i * 8) + "h" + (i % 5 ? 6 : 12)}
              />
            ))}
          </g>
        </g>
        <g className="detail">
          <path d="M465 94h35l34 38h16M356 235h-88l-56 55h-32M261 385h193l46-46h171M307 126h-86l-32-32H98" />
          <g fill="currentColor">
            <circle cx="465" cy="94" r="3" />
            <circle cx="356" cy="235" r="3" />
            <circle cx="261" cy="385" r="3" />
          </g>
          <path d="M530 328v53h141v-53M536 354h128" strokeWidth=".8" />
          <path d="M541 348h40v26h-40zm40 0h75v26h-75z" fill="url(#hatch)" />
          <path d="M98 86h86" strokeWidth="3" strokeDasharray="1 4" />
        </g>
      </g>
    </svg>
  );
}
