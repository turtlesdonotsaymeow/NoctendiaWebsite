import { Rings, Ticks, Target } from "./Instruments";

// Draw the two sides from one flat garment pattern. Coordinates are relative
// to the jacket's center seam.
function JacketPanel({ harness }) {
  return (
    <>
      <path
        fill="url(#cloth)"
        d="M0 54L54 63 66 102 125 122Q150 134 159 182L142 243 170 371 122 385 89 273 78 227Q65 250 65 276L79 332 0 350Z"
      />
      <path
        fill="url(#stitch)"
        d="M89 273 78 227 101 165 107 239 142 379 122 385Z"
      />
      <path d="M0 332L75 315M0 337L76 320M104 116Q85 166 96 210L78 227M130 123Q110 145 112 202L133 241 161 371M92 216L136 250M140 255L115 246" />
      <path
        strokeDasharray="3 3"
        d="M99 115Q80 166 91 207L69 229 55 277 66 313M86 231L124 378M7 342L78 326"
      />
      <path
        fill="#272829"
        d="M59 96L129 120Q158 131 174 196Q142 184 98 211L86 181 106 128Z"
      />
      <path d="M99 204Q139 179 172 191M106 129L127 121M109 131Q131 132 146 146" />
      <path
        strokeDasharray="2 3"
        d="M98 200Q137 176 170 187M111 137Q148 137 160 178"
      />
      <path fill="url(#cloth)" d="M0 267L76 157 61 148 83 142 51 84 11 112Z" />
      <path fill="url(#stitch)" d="M0 267L53 157 40 134 11 112Z" />
      <path d="M7 248L70 158 56 148M116 328L154 318M118 333L155 323M114 343L161 329M111 348L162 334" />
      <path fill="#17191a" d="M0 141L61 97 53 45Q28 56 0 58L0 77 24 84Z" />
      <path d="M53 51Q28 62 0 64M57 94L9 130 30 81 12 76" />
      <circle cx="50" cy="164" r="3" fill="#dbdcd4" />
      <path
        fill="#17191a"
        d="M0 288L69 277 72 296 0 307ZM114 356L165 343 170 362 120 375Z"
      />
      <path d="M12 298L22 296M129 351L134 370 152 365 147 347Z" />
      <path fill="#404141" d="M23 279L25 306 35 304 33 277Z" />
      {harness && (
        <g className="straps" stroke="#eed9d0">
          <path
            fill="#373130"
            d="M84 108L103 114 83 199 61 269 66 281 47 283 43 266 66 194Z"
          />
          <path
            fill="#262322"
            d="M0 230L67 205 73 219 0 248ZM80 208L96 215 88 229 75 223Z"
          />
          <path
            strokeDasharray="3 3"
            d="M91 110L73 196 50 267 53 282M0 236L62 213"
          />
          <path fill="#151516" d="M64 206L82 211 76 230 58 224Z" />
          <circle cx="70" cy="218" r="6" />
          <path fill="#151516" d="M62 173L88 179 85 195 59 189Z" />
          <path d="M66 178L83 182 81 190 64 186Z" />
        </g>
      )}
    </>
  );
}

export default function Uniform({ harness }) {
  return (
    <svg
      className="drawing"
      viewBox="0 0 760 460"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <defs>
        <pattern
          id="stitch"
          width="5"
          height="5"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(34)"
        >
          <path d="M0 0V5" opacity=".45" />
        </pattern>
        <linearGradient id="cloth">
          <stop stopColor="#323334" />
          <stop offset=".65" stopColor="#1b1c1d" />
          <stop offset="1" stopColor="#343434" />
        </linearGradient>
      </defs>
      <g opacity=".24" strokeWidth="1">
        <path
          d="M380 10V450M36 230H725M185 22V430M575 22V430M60 95H700M60 365H700"
          strokeDasharray="9 6 2 6"
        />
        <g transform="translate(380 230)">
          <Rings radii={[182, 210]} />
          <Ticks r={210} count={144} size={12} />
        </g>
      </g>
      <path d="M21 30h18m-9-9v18M721 30h18m-9-9v18M21 430h18m-9-9v18M721 430h18m-9-9v18" />
      <g transform="translate(380 15)">
        <JacketPanel harness={harness} />
        <g transform="scale(-1 1)">
          <JacketPanel harness={harness} />
        </g>
        <path d="M-54 45Q0 34 54 45M-4 145V350M4 145V350" />
        <path d="M0 148V350" strokeWidth="5" strokeDasharray="1 3" />
        <rect x="-16" y="285" width="32" height="25" rx="2" fill="#1e1f20" />
        <rect x="-11" y="290" width="22" height="15" />
        {harness && (
          <g>
            <circle cy="239" r="17" fill="#211e1c" />
            <circle cy="239" r="12" />
          </g>
        )}
      </g>
      <g strokeWidth="1">
        <path d="M258 178H195L151 134H64M435 103H526L569 146H608M518 372H556L608 320H703M305 301H228L163 236H98" />
        <path d="M190 62V399M181 62H202M181 399H202M189 122H198M189 354H198" />
        <path
          d="M63 126H148M592 351H703"
          strokeWidth="7"
          strokeDasharray="1 4"
        />
        <g transform="translate(646 146)">
          <Rings radii={[38, 47, 50]} />
          <Ticks r={46} count={60} size={6} />
          <path
            fill="url(#stitch)"
            d="M-26-18h52v36h-52ZM-19-11v22h38v-22Z"
            fillRule="evenodd"
          />
          <path d="M-25 0H7" />
        </g>
        <g transform="translate(97 289) scale(.75)">
          <Target />
        </g>
      </g>
      <g fill="currentColor">
        <circle cx="258" cy="178" r="3" />
        <circle cx="435" cy="103" r="3" />
        <circle cx="518" cy="372" r="3" />
        <circle cx="305" cy="301" r="3" />
      </g>
    </svg>
  );
}
