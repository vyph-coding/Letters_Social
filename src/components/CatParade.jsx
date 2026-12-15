import { useState } from "react";

const MEOW_QUOTES = [
  "Meo meo~ 🐾",
  "Học React vui nha!",
  "Đừng quên bấm Thích ♥",
  "Purr purr~ 🐱",
];

function WalkingCatSvg({ bodyColor = "#f59e0b", earColor = "#fda4af", stripeColor = "#d97706" }) {
  return (
    <svg
      className="cat-svg"
      viewBox="0 0 96 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Animated tail */}
      <path
        className="cat-tail"
        d="M20 38C10 34 8 20 15 16"
        stroke={bodyColor}
        strokeWidth="6"
        strokeLinecap="round"
      />
      {/* Back legs */}
      <line className="cat-leg leg-back-1" x1="28" y1="45" x2="26" y2="58" stroke={stripeColor} strokeWidth="5.5" strokeLinecap="round" />
      <line className="cat-leg leg-back-2" x1="36" y1="45" x2="38" y2="58" stroke={bodyColor} strokeWidth="5.5" strokeLinecap="round" />
      {/* Front legs */}
      <line className="cat-leg leg-front-1" x1="56" y1="45" x2="54" y2="58" stroke={stripeColor} strokeWidth="5.5" strokeLinecap="round" />
      <line className="cat-leg leg-front-2" x1="63" y1="45" x2="66" y2="58" stroke={bodyColor} strokeWidth="5.5" strokeLinecap="round" />
      {/* Body */}
      <ellipse cx="45" cy="40" rx="22" ry="12.5" fill={bodyColor} />
      {/* Little tabby stripes on back */}
      <path d="M36 29C38 33 38 35 36 37" stroke={stripeColor} strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
      <path d="M44 28C46 32 46 34 44 36" stroke={stripeColor} strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
      <path d="M52 29C54 33 54 35 52 37" stroke={stripeColor} strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
      {/* Head */}
      <g className="cat-head">
        {/* Ears */}
        <path d="M59 24L62 12L70 21Z" fill={bodyColor} strokeLinejoin="round" />
        <path d="M73 21L81 12L83 24Z" fill={bodyColor} strokeLinejoin="round" />
        <path d="M62 22L63.5 15.5L68 20.5Z" fill={earColor} />
        <path d="M75 20.5L79.5 15.5L81 22Z" fill={earColor} />
        {/* Face */}
        <circle cx="71.5" cy="29" r="12.5" fill={bodyColor} />
        {/* Cheeks */}
        <ellipse cx="64.5" cy="31.5" rx="2.5" ry="1.5" fill={earColor} opacity="0.7" />
        <ellipse cx="78.5" cy="31.5" rx="2.5" ry="1.5" fill={earColor} opacity="0.7" />
        {/* Eyes */}
        <circle className="cat-eye" cx="67.5" cy="28" r="2" fill="#1e293b" />
        <circle className="cat-eye" cx="76" cy="28" r="2" fill="#1e293b" />
        <circle cx="68.2" cy="27.3" r="0.7" fill="#ffffff" />
        <circle cx="76.7" cy="27.3" r="0.7" fill="#ffffff" />
        {/* Cute nose & :3 mouth */}
        <polygon points="71.8,30.5 70.3,32 73.3,32" fill="#fb7185" />
        <path d="M69 33.2C70 34.4 71.2 34.2 71.8 33C72.4 34.2 73.6 34.4 74.6 33.2" stroke="#1e293b" strokeWidth="1.4" strokeLinecap="round" fill="none" />
      </g>
    </svg>
  );
}

function SittingCatSvg() {
  return (
    <svg
      className="cat-sitting-svg"
      viewBox="0 0 72 72"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Wagging tail */}
      <path
        className="cat-tail-sit"
        d="M52 56C63 54 66 43 60 38"
        stroke="#475569"
        strokeWidth="6"
        strokeLinecap="round"
      />
      {/* Sitting body */}
      <ellipse cx="36" cy="49" rx="18" ry="16" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.8" />
      {/* Calico patches */}
      <ellipse cx="26" cy="47" rx="7" ry="6" fill="#fb923c" opacity="0.85" />
      <ellipse cx="45" cy="52" rx="6" ry="5" fill="#475569" opacity="0.8" />
      {/* Front paws */}
      <ellipse cx="30" cy="63" rx="4.5" ry="3" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
      <ellipse cx="42" cy="63" rx="4.5" ry="3" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
      {/* Ears */}
      <path d="M21 24L22 10L32 19Z" fill="#fb923c" />
      <path d="M40 19L50 10L51 24Z" fill="#475569" />
      <path d="M23.5 21L24 14L29.5 19Z" fill="#fda4af" />
      <path d="M42.5 19L48 14L48.5 21Z" fill="#fda4af" />
      {/* Head */}
      <circle cx="36" cy="29" r="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.8" />
      {/* Eyes */}
      <circle className="cat-eye" cx="31" cy="28" r="2.2" fill="#1e293b" />
      <circle className="cat-eye" cx="41" cy="28" r="2.2" fill="#1e293b" />
      <circle cx="31.7" cy="27.2" r="0.8" fill="#ffffff" />
      <circle cx="41.7" cy="27.2" r="0.8" fill="#ffffff" />
      {/* Blush */}
      <ellipse cx="26.5" cy="31.5" rx="2.6" ry="1.5" fill="#fda4af" opacity="0.75" />
      <ellipse cx="45.5" cy="31.5" rx="2.6" ry="1.5" fill="#fda4af" opacity="0.75" />
      {/* Nose & mouth */}
      <polygon points="36,30.5 34.4,32.2 37.6,32.2" fill="#fb7185" />
      <path d="M33 33.8C34.2 35 35.4 34.8 36 33.4C36.6 34.8 37.8 35 39 33.8" stroke="#1e293b" strokeWidth="1.5" strokeLinecap="round" fill="none" />
    </svg>
  );
}

function CatParade() {
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [showBubble, setShowBubble] = useState(true);

  function handlePetCat() {
    setQuoteIndex((prev) => (prev + 1) % MEOW_QUOTES.length);
    setShowBubble(true);
  }

  return (
    <div className="cat-stage" aria-hidden="true">
      {/* Ginger cat walking left -> right */}
      <div className="cat-walker walker-ltr">
        <WalkingCatSvg bodyColor="#fb923c" earColor="#fda4af" stripeColor="#ea580c" />
      </div>

      {/* Blue-gray cat strolling right -> left */}
      <div className="cat-walker walker-rtl">
        <WalkingCatSvg bodyColor="#94a3b8" earColor="#f9a8d4" stripeColor="#64748b" />
      </div>

      {/* Cute interactive sitting calico cat in bottom-right */}
      <button
        type="button"
        className="cat-corner-pet"
        onClick={handlePetCat}
        title="Nhấn để vuốt ve mèo!"
      >
        {showBubble && (
          <span className="cat-bubble">{MEOW_QUOTES[quoteIndex]}</span>
        )}
        <SittingCatSvg />
      </button>
    </div>
  );
}

export default CatParade;
