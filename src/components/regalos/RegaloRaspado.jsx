import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Coins, RotateCcw, Sparkles } from 'lucide-react';

/**
 * Interactive coin/finger scratch-off card revealing a hidden message underneath.
 */
export function RegaloRaspado({ data }) {
  const canvasRef = useRef(null);
  const isDrawingRef = useRef(false);
  const strokeCountRef = useRef(0);
  const [isRevealed, setIsRevealed] = useState(false);

  const paintFoil = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const { width, height } = canvas;

    ctx.globalCompositeOperation = 'source-over';
    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, '#ffb8dc');
    gradient.addColorStop(0.5, '#ff88c5');
    gradient.addColorStop(1, '#f4a7d0');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    // Subtle sparkle dots on foil
    ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
    for (let i = 0; i < 42; i += 1) {
      const x = ((i * 73) % width);
      const y = ((i * 41) % height);
      ctx.beginPath();
      ctx.arc(x, y, (i % 3) + 1.5, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 18px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('✨ Raspa aquí con tu dedo o moneda ✨', width / 2, height / 2);
  }, []);

  useEffect(() => {
    paintFoil();
  }, [paintFoil]);

  const checkRevealProgress = () => {
    const canvas = canvasRef.current;
    if (!canvas || isRevealed) return;
    const ctx = canvas.getContext('2d');
    const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let transparent = 0;
    const step = 16;

    for (let i = 3; i < pixels.length; i += 4 * step) {
      if (pixels[i] === 0) {
        transparent += 1;
      }
    }

    const totalSampled = pixels.length / (4 * step);
    if (transparent / totalSampled >= 0.45) {
      setIsRevealed(true);
      confetti({
        particleCount: 70,
        spread: 75,
        origin: { y: 0.6 },
        colors: ['#ff69b4', '#ffd1e8', '#ffffff', '#e6398f'],
      });
    }
  };

  const scratchAtPoint = (clientX, clientY) => {
    const canvas = canvasRef.current;
    if (!canvas || isRevealed) return;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const x = (clientX - rect.left) * scaleX;
    const y = (clientY - rect.top) * scaleY;

    const ctx = canvas.getContext('2d');
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 24, 0, Math.PI * 2);
    ctx.fill();

    strokeCountRef.current += 1;
    if (strokeCountRef.current % 8 === 0) {
      checkRevealProgress();
    }
  };

  const handleReset = () => {
    strokeCountRef.current = 0;
    setIsRevealed(false);
    paintFoil();
  };

  return (
    <div className="regalo-card regalo-raspado">
      <div className="raspado-header">
        <h3 className="regalo-title">{data?.titulo || 'Raspa y Gana'}</h3>
        <span className="raspado-coin-hint">
          <Coins size={16} />
          {data?.instruccion || 'Desliza sobre la tarjeta'}
        </span>
      </div>

      <div className="raspado-board">
        {/* Surprise layer underneath */}
        <motion.div
          className="raspado-secret"
          animate={isRevealed ? { scale: [0.96, 1.03, 1] } : undefined}
          transition={{ duration: 0.4 }}
        >
          <span className="raspado-emoji" aria-hidden="true">
            {data?.emoji || '🎁'}
          </span>
          <p className="raspado-message">{data?.mensajeSorpresa}</p>
          {isRevealed && (
            <span className="raspado-revealed-tag">
              <Sparkles size={14} /> ¡Sorpresa descubierta!
            </span>
          )}
        </motion.div>

        {/* Scratchable canvas foil */}
        <canvas
          ref={canvasRef}
          width={420}
          height={210}
          className={`raspado-canvas ${isRevealed ? 'is-revealed' : ''}`}
          onPointerDown={(e) => {
            isDrawingRef.current = true;
            e.currentTarget.setPointerCapture(e.pointerId);
            scratchAtPoint(e.clientX, e.clientY);
          }}
          onPointerMove={(e) => {
            if (!isDrawingRef.current) return;
            scratchAtPoint(e.clientX, e.clientY);
          }}
          onPointerUp={() => {
            isDrawingRef.current = false;
            checkRevealProgress();
          }}
          onPointerCancel={() => {
            isDrawingRef.current = false;
          }}
        />
      </div>

      {isRevealed && (
        <button
          type="button"
          className="btn btn-secondary raspado-reset-btn"
          onClick={handleReset}
        >
          <RotateCcw size={15} /> Volver a raspar
        </button>
      )}
    </div>
  );
}
