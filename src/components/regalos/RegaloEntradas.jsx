import { useState } from 'react';
import { motion } from 'framer-motion';
import { RefreshCw, Sparkles } from 'lucide-react';

function BarcodeLines() {
  const widths = [3, 1, 4, 2, 1, 3, 2, 4, 1, 2, 3, 1, 4, 2, 1];
  return (
    <div className="concert-barcode" aria-hidden="true">
      {widths.map((h, i) => (
        <span key={i} style={{ height: `${h * 2 + 1}px` }} />
      ))}
    </div>
  );
}

/**
 * Two horizontal Christmas concert tickets labeled "TÚ" and "YO" with 3D flip.
 */
export function RegaloEntradas({ data }) {
  const [isFlipped, setIsFlipped] = useState(false);
  const entradas = Array.isArray(data?.entradas) ? data.entradas.slice(0, 2) : [];
  const defaultPersonas = ['TÚ', 'YO'];

  return (
    <div className="regalo-card regalo-entradas">
      <div className="entradas-header">
        <Sparkles size={18} />
        <h3 className="regalo-title">{data?.titulo || 'Entradas Navideñas'}</h3>
      </div>

      <div className="concert-tickets-stack">
        {entradas.map((entrada, index) => {
          const persona = entrada.persona || defaultPersonas[index] || `PASE ${index + 1}`;
          const ticketNum = index === 0 ? '2412-001' : '2412-002';

          return (
            <div key={index} className="concert-perspective">
              <motion.div
                className="concert-inner"
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ type: 'spring', stiffness: 185, damping: 19 }}
              >
                {/* Front Face (Horizontal Concert Ticket) */}
                <div className={`concert-face concert-front concert-theme-${index + 1}`}>
                  <span className="concert-notch concert-notch-left" aria-hidden="true" />
                  <span className="concert-notch concert-notch-right" aria-hidden="true" />

                  {/* Left decorative holiday artwork */}
                  <div className="concert-art">
                    <span className="concert-snow-dec" aria-hidden="true">❄</span>
                    <span className="concert-emoji" aria-hidden="true">
                      {entrada.emoji || '🎄'}
                    </span>
                    <span className="concert-persona-pill">{persona}</span>
                  </div>

                  {/* Center event title & date box */}
                  <div className="concert-main">
                    <span className="concert-eyebrow">
                      PASES DE NAVIDAD · {persona}
                    </span>
                    <h4 className="concert-title">{entrada.titulo}</h4>
                    <div className="concert-date-box">
                      <span>{data?.fecha || 'DIC · 2026'}</span>
                      <span className="concert-sep">•</span>
                      <span>{data?.lugar || 'ESPECIAL'}</span>
                    </div>
                  </div>

                  {/* Right perforated stub */}
                  <div className="concert-stub">
                    <div className="concert-stub-meta">
                      <span>PASE</span>
                      <strong>{persona}</strong>
                      <span>#{ticketNum}</span>
                    </div>
                    <BarcodeLines />
                  </div>
                </div>

                {/* Back Face */}
                <div className={`concert-face concert-back concert-theme-${index + 1}`}>
                  <span className="concert-notch concert-notch-left" aria-hidden="true" />
                  <span className="concert-notch concert-notch-right" aria-hidden="true" />

                  <div className="concert-back-content">
                    <span className="concert-back-badge">
                      {entrada.emoji || '🎁'} ENTRADA PARA {persona}
                    </span>
                    <p className="concert-back-text">{entrada.texto}</p>
                  </div>

                  <div className="concert-stub concert-stub-back">
                    <span>VÁLIDO</span>
                    <strong>TÚ & YO</strong>
                    <span>🎄</span>
                  </div>
                </div>
              </motion.div>
            </div>
          );
        })}
      </div>

      <motion.button
        type="button"
        className="btn btn-primary entradas-flip-btn"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.96 }}
        onClick={() => setIsFlipped((prev) => !prev)}
      >
        <RefreshCw size={17} />
        <span>
          {isFlipped ? 'Ver frente de las entradas' : 'Voltear las 2 entradas'}
        </span>
      </motion.button>
    </div>
  );
}
