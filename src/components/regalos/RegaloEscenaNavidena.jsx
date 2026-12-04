import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Sparkles } from 'lucide-react';

const SNOWFLAKES = [
  { left: '8%', delay: 0, duration: 5.5, size: 12 },
  { left: '22%', delay: 1.2, duration: 6.2, size: 15 },
  { left: '38%', delay: 0.5, duration: 4.8, size: 11 },
  { left: '54%', delay: 2.1, duration: 5.9, size: 14 },
  { left: '70%', delay: 0.9, duration: 5.1, size: 13 },
  { left: '86%', delay: 1.7, duration: 6.4, size: 14 },
];

/**
 * Detailed realistic vector illustration of Santa in his sleigh pulled by reindeer.
 */
function RealisticSantaSleigh() {
  return (
    <svg viewBox="0 0 360 110" className="santa-sleigh-svg" aria-hidden="true">
      <defs>
        <linearGradient id="sleighRed" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#d90429" />
          <stop offset="100%" stopColor="#8d0801" />
        </linearGradient>
        <linearGradient id="goldTrim" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ffd166" />
          <stop offset="50%" stopColor="#fff3b0" />
          <stop offset="100%" stopColor="#f4a261" />
        </linearGradient>
        <linearGradient id="deerCoat" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#a46c44" />
          <stop offset="100%" stopColor="#6f4324" />
        </linearGradient>
      </defs>

      {/* Golden stardust trail */}
      <circle cx="14" cy="76" r="2.2" fill="#ffe699" opacity="0.7" />
      <circle cx="28" cy="68" r="1.8" fill="#ffffff" opacity="0.8" />
      <circle cx="42" cy="80" r="2.4" fill="#ffd166" opacity="0.65" />

      {/* Reins */}
      <path d="M126 48 Q195 62 296 50" fill="none" stroke="#ffd166" strokeWidth="1.6" />
      <path d="M126 52 Q180 68 232 54" fill="none" stroke="#ffd166" strokeWidth="1.4" />

      {/* Sleigh Runners */}
      <path
        d="M36 86 Q24 86 24 76 M32 86 H134 Q152 86 156 72"
        fill="none"
        stroke="url(#goldTrim)"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <line x1="56" y1="74" x2="52" y2="86" stroke="#f4a261" strokeWidth="3" />
      <line x1="114" y1="74" x2="118" y2="86" stroke="#f4a261" strokeWidth="3" />

      {/* Gift Sack inside Sleigh */}
      <path d="M48 54 C42 36, 70 30, 76 48 L74 62 L48 62 Z" fill="#b56576" stroke="#8b3a52" strokeWidth="1.5" />
      <rect x="52" y="34" width="12" height="10" rx="2" fill="#ff74b8" transform="rotate(-12 52 34)" />
      <rect x="64" y="37" width="10" height="9" rx="2" fill="#ffd166" transform="rotate(10 64 37)" />

      {/* Santa Body, Beard, Hat & Face */}
      <ellipse cx="98" cy="48" rx="14" ry="15" fill="#d90429" />
      <path d="M88 46 Q98 49 108 46" fill="none" stroke="#222" strokeWidth="3" />
      <rect x="95" y="44" width="6" height="5" rx="1" fill="#ffd166" />
      {/* Santa Face */}
      <circle cx="101" cy="31" r="8" fill="#ffd6ba" />
      {/* Fluffy White Beard & Mustache */}
      <path d="M93 33 Q101 47 110 34 Q105 39 93 33 Z" fill="#ffffff" />
      <ellipse cx="103" cy="33" rx="4.5" ry="2.2" fill="#ffffff" />
      {/* Eyes & Rosy Cheek */}
      <circle cx="104" cy="29" r="1" fill="#2b2d42" />
      <circle cx="100" cy="31" r="1.5" fill="#ff8fab" opacity="0.7" />
      {/* Santa Hat */}
      <path d="M92 26 Q100 12 113 21 L107 26 Z" fill="#d90429" />
      <rect x="92" y="24" width="17" height="4" rx="2" fill="#ffffff" />
      <circle cx="114" cy="22" r="3" fill="#ffffff" />
      {/* Santa Arm waving */}
      <path d="M107 42 Q122 34 128 28" fill="none" stroke="#d90429" strokeWidth="5.5" strokeLinecap="round" />
      <circle cx="129" cy="27" r="3" fill="#ffffff" />

      {/* Ornate Sleigh Shell */}
      <path
        d="M42 52 Q40 76 62 76 H128 Q144 76 146 58 Q132 58 122 50 Q112 62 84 62 Q66 62 56 50 Z"
        fill="url(#sleighRed)"
        stroke="url(#goldTrim)"
        strokeWidth="2.5"
      />
      <path d="M58 68 Q94 74 134 65" fill="none" stroke="#ffd166" strokeWidth="1.8" opacity="0.85" />

      {/* Back Reindeer */}
      <g transform="translate(192, 24)">
        {/* Legs */}
        <path d="M18 32 L10 46 M26 32 L22 47 M42 30 L50 44 M46 28 L58 38" stroke="#6f4324" strokeWidth="3.2" strokeLinecap="round" />
        {/* Body & Neck */}
        <ellipse cx="32" cy="26" rx="16" ry="8.5" fill="url(#deerCoat)" />
        <path d="M40 22 L48 10 L56 14 L46 26 Z" fill="url(#deerCoat)" />
        {/* Head */}
        <ellipse cx="54" cy="12" rx="7" ry="4.5" fill="#8b5a34" />
        {/* Antlers */}
        <path d="M50 8 L45 0 M47 4 L43 3 M53 8 L55 1" stroke="#d4a373" strokeWidth="1.6" strokeLinecap="round" />
        {/* Collar */}
        <path d="M42 18 L48 22" stroke="#d90429" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* Lead Reindeer (Rudolph) */}
      <g transform="translate(268, 18)">
        {/* Legs */}
        <path d="M18 34 L8 48 M26 34 L20 49 M44 32 L54 45 M48 30 L62 39" stroke="#6f4324" strokeWidth="3.2" strokeLinecap="round" />
        {/* Body & Neck */}
        <ellipse cx="33" cy="28" rx="17" ry="9" fill="url(#deerCoat)" />
        <path d="M42 23 L50 10 L58 14 L48 27 Z" fill="url(#deerCoat)" />
        {/* Head */}
        <ellipse cx="56" cy="12" rx="7.5" ry="4.8" fill="#9c6644" />
        {/* Glowing Red Nose */}
        <circle cx="64" cy="12" r="2.8" fill="#ff2a55" />
        <circle cx="64" cy="12" r="5" fill="#ff2a55" opacity="0.35" />
        {/* Antlers */}
        <path d="M52 8 L46 -1 M49 3 L44 2 M55 8 L58 0 M56 4 L60 3" stroke="#e6ccb2" strokeWidth="1.8" strokeLinecap="round" />
        {/* Collar & Bell */}
        <path d="M44 19 L50 23" stroke="#d90429" strokeWidth="3.2" strokeLinecap="round" />
        <circle cx="49" cy="24" r="2.2" fill="#ffd166" />
      </g>
    </svg>
  );
}

/**
 * Animated Christmas scene with realistic flying Santa, glowing tree, snow, and opening card.
 */
export function RegaloEscenaNavidena({ data }) {
  const [cardOpen, setCardOpen] = useState(false);

  const handleOpenCard = () => {
    setCardOpen(true);
    confetti({
      particleCount: 65,
      spread: 70,
      origin: { y: 0.62 },
      colors: ['#ff69b4', '#ffffff', '#ffd700', '#ffb8dc'],
    });
  };

  return (
    <div className="regalo-card regalo-escena">
      <div className="escena-sky">
        {/* Crescent Moon */}
        <div className="escena-moon" aria-hidden="true" />

        {/* Twinkling stars */}
        <span className="escena-star star-1" aria-hidden="true">✦</span>
        <span className="escena-star star-2" aria-hidden="true">✧</span>
        <span className="escena-star star-3" aria-hidden="true">✦</span>

        {/* Falling snow */}
        {SNOWFLAKES.map((flake, idx) => (
          <motion.span
            key={idx}
            className="escena-snow"
            style={{ left: flake.left, fontSize: flake.size }}
            aria-hidden="true"
            animate={{ y: [-20, 310], opacity: [0, 1, 0.9, 0] }}
            transition={{
              repeat: Infinity,
              duration: flake.duration,
              delay: flake.delay,
              ease: 'linear',
            }}
          >
            ❄
          </motion.span>
        ))}

        {/* Realistic Santa flying across the sky */}
        <motion.div
          className="escena-santa-wrap"
          aria-hidden="true"
          animate={{ x: [-240, 620], y: [4, -8, 2, -6, 4] }}
          transition={{
            x: { repeat: Infinity, duration: 9.5, ease: 'linear' },
            y: { repeat: Infinity, duration: 2.6, ease: 'easeInOut' },
          }}
        >
          <RealisticSantaSleigh />
        </motion.div>

        {/* Christmas Tree SVG */}
        <svg viewBox="0 0 140 160" className="escena-tree" aria-hidden="true">
          <polygon points="70,12 64,24 51,24 61,32 57,44 70,36 83,44 79,32 89,24 76,24" fill="#ffe066" />
          <polygon points="70,26 40,68 100,68" fill="#52b788" />
          <polygon points="70,50 30,102 110,102" fill="#40916c" />
          <polygon points="70,78 20,136 120,136" fill="#2d6a4f" />
          <rect x="60" y="136" width="20" height="20" rx="3" fill="#8d5524" />
          <circle cx="58" cy="58" r="4.5" fill="#ff74b8" />
          <circle cx="82" cy="86" r="4.5" fill="#ffd6eb" />
          <circle cx="52" cy="112" r="5" fill="#ff69b4" />
          <circle cx="88" cy="120" r="4.5" fill="#ffe066" />
        </svg>

        {/* Opening Christmas Card */}
        <div className="escena-card-wrap">
          <AnimatePresence mode="wait">
            {!cardOpen ? (
              <motion.button
                key="closed-card"
                type="button"
                className="escena-card-closed"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ rotateY: 90, opacity: 0 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                onClick={handleOpenCard}
              >
                <Sparkles size={22} />
                <strong>{data?.titulo || 'Tarjeta Navideña'}</strong>
                <span>Toca para abrir la tarjeta</span>
              </motion.button>
            ) : (
              <motion.div
                key="open-card"
                className="escena-card-opened"
                initial={{ rotateY: -90, opacity: 0, scale: 0.9 }}
                animate={{ rotateY: 0, opacity: 1, scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, damping: 18 }}
              >
                <h4 className="escena-card-title">{data?.titulo}</h4>
                <p className="escena-card-msg">{data?.mensaje}</p>
                {data?.firma && <p className="escena-card-sign">{data.firma}</p>}
                <button
                  type="button"
                  className="btn btn-secondary escena-close-btn"
                  onClick={() => setCardOpen(false)}
                >
                  Cerrar tarjeta
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="escena-ground" aria-hidden="true" />
      </div>
    </div>
  );
}
