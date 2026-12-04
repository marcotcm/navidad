import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Award, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';

/**
 * Interactive multiple-choice quiz gift component.
 */
export function RegaloCuestionario({ data }) {
  const preguntas = Array.isArray(data?.preguntas) ? data.preguntas : [];

  const [step, setStep] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const currentQuestion = preguntas[step];
  const isAnswered = selectedOption !== null;
  const isCorrect =
    currentQuestion && selectedOption === currentQuestion.respuestaCorrecta;

  const handleSelectOption = (optionIndex) => {
    if (isAnswered || !currentQuestion) return;
    setSelectedOption(optionIndex);
    if (optionIndex === currentQuestion.respuestaCorrecta) {
      setScore((prev) => prev + 1);
      confetti({
        particleCount: 45,
        spread: 60,
        origin: { y: 0.65 },
        colors: ['#ff69b4', '#ffb8dc', '#ffffff', '#e6398f'],
      });
    }
  };

  const handleNext = () => {
    if (step + 1 >= preguntas.length) {
      setFinished(true);
      confetti({
        particleCount: 80,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#ff69b4', '#ffd1e8', '#ffffff', '#e6398f'],
      });
    } else {
      setStep((prev) => prev + 1);
      setSelectedOption(null);
    }
  };

  const handleRestart = () => {
    setStep(0);
    setSelectedOption(null);
    setScore(0);
    setFinished(false);
  };

  if (preguntas.length === 0) {
    return (
      <div className="regalo-card">
        <p className="regalo-subtitle">No hay preguntas configuradas.</p>
      </div>
    );
  }

  return (
    <div className="regalo-card regalo-quiz">
      <div className="quiz-top">
        <h3 className="regalo-title">{data?.titulo || 'Cuestionario'}</h3>
        {!finished && (
          <span className="quiz-counter">
            Pregunta {step + 1} / {preguntas.length}
          </span>
        )}
      </div>

      <AnimatePresence mode="wait">
        {!finished ? (
          <motion.div
            key={step}
            className="quiz-body"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.28 }}
          >
            <p className="quiz-question">{currentQuestion.pregunta}</p>

            <div className="quiz-options">
              {currentQuestion.opciones.map((opcion, idx) => {
                const isSelected = selectedOption === idx;
                const isRight = idx === currentQuestion.respuestaCorrecta;

                let stateClass = '';
                if (isAnswered) {
                  if (isRight) stateClass = 'is-correct';
                  else if (isSelected) stateClass = 'is-wrong';
                }

                return (
                  <motion.button
                    key={idx}
                    type="button"
                    whileHover={!isAnswered ? { scale: 1.015 } : undefined}
                    whileTap={!isAnswered ? { scale: 0.98 } : undefined}
                    className={`quiz-option ${stateClass}`}
                    onClick={() => handleSelectOption(idx)}
                    disabled={isAnswered}
                  >
                    <span>{opcion}</span>
                    {isAnswered && isRight && <CheckCircle2 size={18} />}
                    {isAnswered && isSelected && !isRight && <XCircle size={18} />}
                  </motion.button>
                );
              })}
            </div>

            {isAnswered && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="quiz-feedback"
              >
                <p className={isCorrect ? 'quiz-msg-ok' : 'quiz-msg-try'}>
                  {isCorrect
                    ? currentQuestion.mensajeExito || '¡Respuesta correcta!'
                    : '¡Casi! Pero igual te llevas la buena vibra rosa.'}
                </p>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={handleNext}
                >
                  {step + 1 >= preguntas.length ? 'Ver resultado' : 'Siguiente'}
                </button>
              </motion.div>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="result"
            className="quiz-result"
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 220, damping: 18 }}
          >
            <Award size={44} className="quiz-award-icon" />
            <h4>¡Cuestionario completado!</h4>
            <p>
              Aciertos: <strong>{score}</strong> de <strong>{preguntas.length}</strong>
            </p>
            <button
              type="button"
              className="btn btn-secondary quiz-retry-btn"
              onClick={handleRestart}
            >
              <RotateCcw size={16} /> Volver a jugar
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
