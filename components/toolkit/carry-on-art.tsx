import type { CarryOnArt as Art } from "@/types";

/* Fixed inks: the bag interior looks the same in light and dark mode. */
const INK = "#19224a";
const PAPER = "#f3efe6";
const SILVER = "#c9ced8";
const SILVER_2 = "#dfe3ea";
const CORAL = "#e0401f";
const CORAL_DARK = "#b9321a";
const COBALT = "#2d63d8";
const SUN = "#ffc23d";
const SKY = "#cfe9f8";
const CYAN = "#61dafb";

const MONO = "ui-monospace, Menlo, monospace";

function Laptop() {
  return (
    <svg viewBox="0 0 220 150">
      <rect
        x="6"
        y="6"
        width="208"
        height="138"
        rx="12"
        fill={SILVER}
        stroke={INK}
        strokeWidth="3"
      />
      <rect x="16" y="16" width="188" height="118" rx="8" fill={SILVER_2} />
      <g transform="rotate(-12 61 53)">
        <rect
          x="35"
          y="38"
          width="52"
          height="30"
          rx="8"
          fill={CORAL}
          stroke="#fff"
          strokeWidth="3"
        />
        <text
          x="61"
          y="58"
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="14"
          fontWeight="700"
          fill="#fff"
        >
          {"</>"}
        </text>
      </g>
      <g transform="rotate(10 150 50)">
        <circle cx="150" cy="50" r="19" fill={CYAN} stroke="#fff" strokeWidth="3" />
        {[0, 60, 120].map((angle) => (
          <ellipse
            key={angle}
            cx="150"
            cy="50"
            rx="12"
            ry="4.5"
            fill="none"
            stroke={INK}
            strokeWidth="1.6"
            transform={`rotate(${angle} 150 50)`}
          />
        ))}
        <circle cx="150" cy="50" r="2.4" fill={INK} />
      </g>
      <g transform="rotate(6 112 105)">
        <rect
          x="78"
          y="92"
          width="68"
          height="26"
          rx="13"
          fill={SUN}
          stroke="#fff"
          strokeWidth="3"
        />
        <text
          x="112"
          y="110"
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="12"
          fontWeight="700"
          fill={INK}
        >
          npm i
        </text>
      </g>
      <g transform="rotate(-8 175 109)">
        <rect
          x="160"
          y="94"
          width="30"
          height="30"
          rx="6"
          fill={COBALT}
          stroke="#fff"
          strokeWidth="3"
        />
        <text
          x="175"
          y="114"
          textAnchor="middle"
          fontFamily={MONO}
          fontSize="12"
          fontWeight="700"
          fill="#fff"
        >
          TS
        </text>
      </g>
    </svg>
  );
}

function Hoodie() {
  return (
    <svg viewBox="0 0 200 150">
      {/* Laid flat: body, sleeves, hood */}
      <path
        d="M72 18q28-14 56 0l24 10 42 66-24 13-22-34v69H52V73l-22 34-24-13 42-66Z"
        fill={CORAL}
        stroke={INK}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M76 20q24 32 48 0-24-12-48 0Z" fill={CORAL_DARK} stroke={INK} strokeWidth="2.5" />
      <path d="M92 34v26M108 34v30" stroke={PAPER} strokeWidth="3" strokeLinecap="round" />
      <circle cx="92" cy="62" r="3.5" fill={PAPER} />
      <circle cx="108" cy="66" r="3.5" fill={PAPER} />
      <text
        x="100"
        y="92"
        textAnchor="middle"
        fontFamily={MONO}
        fontSize="16"
        fontWeight="700"
        fill={PAPER}
      >
        {"{ }"}
      </text>
      <path
        d="M70 108h60l8 28H62Z"
        fill={CORAL_DARK}
        stroke={INK}
        strokeOpacity="0.4"
        strokeWidth="2"
      />
      <path
        d="M52 132h96M18 99l20 11M182 99l-20 11"
        stroke={INK}
        strokeOpacity="0.35"
        strokeWidth="2"
      />
    </svg>
  );
}

function Headphones() {
  return (
    <svg viewBox="0 0 140 130">
      <path
        d="M30 84C30 18 110 18 110 84"
        fill="none"
        stroke={INK}
        strokeWidth="15"
        strokeLinecap="round"
      />
      <path
        d="M30 84C30 18 110 18 110 84"
        fill="none"
        stroke={PAPER}
        strokeWidth="8"
        strokeLinecap="round"
      />
      <rect
        x="12"
        y="70"
        width="34"
        height="50"
        rx="15"
        fill={PAPER}
        stroke={INK}
        strokeWidth="3"
      />
      <rect
        x="94"
        y="70"
        width="34"
        height="50"
        rx="15"
        fill={PAPER}
        stroke={INK}
        strokeWidth="3"
      />
      <rect x="21" y="79" width="16" height="32" rx="8" fill={CORAL} />
      <rect x="103" y="79" width="16" height="32" rx="8" fill={CORAL} />
    </svg>
  );
}

function Duck() {
  return (
    <svg viewBox="0 0 124 110">
      <path d="M16 72 4 54l22 10Z" fill={SUN} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <ellipse cx="58" cy="78" rx="44" ry="26" fill={SUN} stroke={INK} strokeWidth="3" />
      <circle cx="86" cy="42" r="22" fill={SUN} stroke={INK} strokeWidth="3" />
      <path d="M106 40q16 1 13 9-7 5-16 2Z" fill="#ff8a1f" stroke={INK} strokeWidth="2.5" />
      <circle cx="92" cy="36" r="3.5" fill={INK} />
      <path d="M38 78q17-15 36 0-17 13-36 0Z" fill="#f2a900" />
    </svg>
  );
}

function Tumbler() {
  return (
    <svg viewBox="0 0 80 140">
      <rect
        x="14"
        y="26"
        width="52"
        height="108"
        rx="10"
        fill={COBALT}
        stroke={INK}
        strokeWidth="3"
      />
      <rect x="14" y="60" width="52" height="16" fill={INK} opacity="0.25" />
      <rect x="9" y="9" width="62" height="21" rx="6" fill={PAPER} stroke={INK} strokeWidth="3" />
      <rect x="30" y="14" width="20" height="5" rx="2.5" fill={INK} />
      <ellipse cx="40" cy="103" rx="9" ry="12" fill={PAPER} />
      <path d="M40 92q-5 11 0 22" fill="none" stroke={COBALT} strokeWidth="2.2" />
    </svg>
  );
}

function Sketchbook() {
  return (
    <svg viewBox="0 0 150 160">
      <rect
        x="14"
        y="8"
        width="112"
        height="144"
        rx="6"
        fill={PAPER}
        stroke={INK}
        strokeWidth="3"
      />
      {[22, 38, 54, 70, 86, 102, 118, 134].map((y) => (
        <circle key={y} cx="14" cy={y} r="4.5" fill="none" stroke={INK} strokeWidth="2.5" />
      ))}
      <rect
        x="30"
        y="22"
        width="82"
        height="14"
        rx="3"
        fill="none"
        stroke={COBALT}
        strokeWidth="2"
      />
      <rect
        x="30"
        y="44"
        width="48"
        height="40"
        rx="3"
        fill="none"
        stroke={COBALT}
        strokeWidth="2"
      />
      <path d="M30 44l48 40M78 44 30 84" stroke={COBALT} strokeWidth="1.4" />
      <path d="M86 50h26M86 60h22M86 70h26" stroke={COBALT} strokeWidth="2" strokeLinecap="round" />
      <rect x="30" y="94" width="38" height="12" rx="6" fill={CORAL} />
      <path
        d="M30 120h70M30 130h50"
        stroke={INK}
        strokeOpacity="0.3"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <g transform="rotate(28 128 96)">
        <rect
          x="122"
          y="40"
          width="11"
          height="84"
          rx="3"
          fill={CORAL}
          stroke={INK}
          strokeWidth="2"
        />
        <rect x="122" y="40" width="11" height="12" rx="3" fill={INK} />
        <path d="M122 124l5.5 13 5.5-13Z" fill={INK} />
      </g>
    </svg>
  );
}

function Phone() {
  return (
    <svg viewBox="0 0 80 150">
      <rect x="6" y="6" width="68" height="138" rx="14" fill={INK} stroke={PAPER} strokeWidth="3" />
      <rect x="12" y="14" width="56" height="122" rx="8" fill={SKY} />
      <rect x="32" y="18" width="16" height="5" rx="2.5" fill={INK} />
      <rect x="18" y="30" width="44" height="8" rx="3" fill={COBALT} />
      <rect x="18" y="44" width="44" height="30" rx="4" fill="#fff" />
      <circle cx="40" cy="59" r="8" fill={SUN} />
      <rect x="18" y="82" width="30" height="5" rx="2.5" fill={INK} opacity="0.4" />
      <rect x="18" y="92" width="38" height="5" rx="2.5" fill={INK} opacity="0.4" />
      <rect x="18" y="116" width="44" height="12" rx="6" fill={CORAL} />
    </svg>
  );
}

function Chargers() {
  return (
    <svg viewBox="0 0 170 120">
      {[
        [48, 38],
        [40, 31],
        [32, 24],
      ].map(([rx, ry]) => (
        <ellipse
          key={rx}
          cx="62"
          cy="62"
          rx={rx}
          ry={ry}
          fill="none"
          stroke={PAPER}
          strokeWidth="5"
        />
      ))}
      <path
        d="M108 70q18 24 36 10"
        fill="none"
        stroke={PAPER}
        strokeWidth="5"
        strokeLinecap="round"
      />
      <rect
        x="138"
        y="70"
        width="22"
        height="14"
        rx="3"
        fill={SILVER}
        stroke={INK}
        strokeWidth="2"
        transform="rotate(-30 149 77)"
      />
      <rect
        x="116"
        y="10"
        width="44"
        height="36"
        rx="7"
        fill={PAPER}
        stroke={INK}
        strokeWidth="2.5"
      />
      <rect x="124" y="24" width="10" height="5" rx="2.5" fill={INK} />
      <rect x="142" y="24" width="10" height="5" rx="2.5" fill={INK} />
    </svg>
  );
}

const ART: Record<Art, () => React.ReactElement> = {
  laptop: Laptop,
  hoodie: Hoodie,
  headphones: Headphones,
  duck: Duck,
  tumbler: Tumbler,
  sketchbook: Sketchbook,
  phone: Phone,
  chargers: Chargers,
};

/** Flat illustrations of what is packed in the cabin bag. Decorative: the label carries the name. */
export function CarryOnArt({ art }: { art: Art }) {
  const Illustration = ART[art];
  return (
    <span aria-hidden className="block size-full [&>svg]:size-full">
      <Illustration />
    </span>
  );
}
