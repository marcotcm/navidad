import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, MailOpen } from 'lucide-react';

function LetterBackgroundDecor() {
  return (
    <svg
      viewBox="0 0 420 520"
      className="carta-watercolor-svg"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {/* Large soft heart top-left */}
      <path
        d="M95 100 C65 55, 5 75, 25 135 C42 185, 95 225, 95 225 C95 225, 148 185, 165 135 C185 75, 125 55, 95 100 Z"
        fill="none"
        stroke="#f7d6dc"
        strokeWidth="12"
        strokeLinejoin="round"
      />
      {/* Top-right soft stars & heart */}
      <polygon
        points="290,28 308,76 360,78 318,110 332,160 290,130 248,160 262,110 220,78 272,76"
        fill="#f6dce0"
      />
      <path
        d="M352 46 C336 22, 302 32, 314 66 C324 94, 352 114, 352 114 C352 114, 380 94, 390 66 C402 32, 368 22, 352 46 Z"
        fill="none"
        stroke="#f8d4da"
        strokeWidth="8"
      />
      <polygon
        points="356,162 367,190 398,192 374,210 382,240 356,222 330,240 338,210 314,192 345,190"
        fill="#f6dce0"
      />
      {/* Center faint heart behind message */}
      <path
        d="M235 235 C215 202, 165 215, 180 260 C192 296, 235 326, 235 326 C235 326, 278 296, 290 260 C305 215, 255 202, 235 235 Z"
        fill="none"
        stroke="#f9dee3"
        strokeWidth="9"
      />
      {/* Bottom-left soft stars */}
      <polygon
        points="52,390 65,424 102,426 73,448 83,484 52,462 21,484 31,448 2,426 39,424"
        fill="#f6dce0"
      />
      <polygon
        points="92,456 99,475 120,476 103,488 109,508 92,496 75,508 81,488 64,476 85,475"
        fill="#f6dce0"
      />
      {/* Bottom-right outline heart */}
      <path
        d="M325 452 C310 432, 282 440, 290 468 C297 490, 325 508, 325 508 C325 508, 353 490, 360 468 C368 440, 340 432, 325 452 Z"
        fill="none"
        stroke="#f7d6dc"
        strokeWidth="7"
      />
    </svg>
  );
}

/**
 * Interactive pink envelope letter that enlarges and unfolds into romantic stationary.
 */
export function RegaloCarta({ data }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="regalo-card regalo-carta">
      <AnimatePresence mode="wait">
        {!isOpen ? (
          <motion.button
            key="envelope"
            type="button"
            className="carta-envelope"
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 1.08, opacity: 0 }}
            whileHover={{ scale: 1.04, y: -3 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            onClick={() => setIsOpen(true)}
          >
            <span className="envelope-flap" aria-hidden="true" />
            <span className="envelope-seal" aria-hidden="true">
              <Heart size={22} fill="currentColor" />
            </span>
            <span className="envelope-title">{data?.titulo || 'Carta Especial'}</span>
            <span className="envelope-hint">
              <MailOpen size={15} /> Toca para abrir y leer
            </span>
          </motion.button>
        ) : (
          <motion.div
            key="letter-paper"
            className="carta-stationary"
            initial={{ scale: 0.72, y: 24, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.85, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 210, damping: 20 }}
          >
            <LetterBackgroundDecor />

            <div className="carta-stationary-inner">
              <h3 className="carta-script-title">{data?.titulo || 'Mi amor'}</h3>
              {data?.para && <p className="carta-recipient">{data.para}</p>}
              <p className="carta-prose">{data?.mensaje}</p>

              <div className="carta-closing-block">
                {data?.firma && <p className="carta-closing-main">{data.firma}</p>}
                {data?.subfirma && <p className="carta-closing-sub">{data.subfirma}</p>}
              </div>

              <button
                type="button"
                className="btn btn-secondary carta-fold-btn"
                onClick={() => setIsOpen(false)}
              >
                Guardar en el sobre
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
