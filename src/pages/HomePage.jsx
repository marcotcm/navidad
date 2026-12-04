import { useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { Check, Gift } from 'lucide-react';
import { AdventDoor, Modal } from '../components';
import { RegaloRenderer } from '../components/regalos';
import regalosData from '../data/regalos.json';
import { useApp } from '../hooks/useApp';
import { ADVENT_DAYS, isDayUnlocked } from '../utils/adventDays';
import { formatDate } from '../utils/formatDate';

/**
 * Barbie-pink Advent Calendar home page (days 1-24).
 */
export function HomePage() {
  const { user, claimedGifts, markDayOpened, claimDayGift } = useApp();
  const [todayDate] = useState(() => new Date());
  const [animatingDay, setAnimatingDay] = useState(null);
  const [shakingDay, setShakingDay] = useState(null);
  const [selectedDay, setSelectedDay] = useState(null);
  const [claiming, setClaiming] = useState(false);
  const [notice, setNotice] = useState('');
  const openTimerRef = useRef(null);
  const shakeTimerRef = useRef(null);

  const openedDays = user?.openedDays || [];
  const isAdmin = Boolean(user?.isAdmin);
  const selectedGift =
    selectedDay !== null
      ? regalosData.find((item) => item.dia === selectedDay) || null
      : null;

  const isSelectedGiftClaimed = Boolean(
    selectedGift &&
      (claimedGifts.some((item) => item.dia === selectedGift.dia) ||
        (!isAdmin && selectedGift.reclamado)),
  );

  useEffect(() => {
    return () => {
      clearTimeout(openTimerRef.current);
      clearTimeout(shakeTimerRef.current);
    };
  }, []);

  const handleSelectDay = async (day) => {
    const unlocked = isDayUnlocked(day, todayDate, isAdmin);

    if (!unlocked) {
      setNotice(`El día ${day} se desbloquea el ${day} de diciembre.`);
      setShakingDay(day);
      clearTimeout(shakeTimerRef.current);
      shakeTimerRef.current = setTimeout(() => {
        setShakingDay(null);
      }, 500);
      return;
    }

    setNotice('');

    if (openedDays.includes(day)) {
      setSelectedDay(day);
      return;
    }

    if (animatingDay === day) {
      return;
    }

    setAnimatingDay(day);

    try {
      await markDayOpened(day);
    } catch (err) {
      setNotice(err.message);
      setAnimatingDay(null);
      return;
    }

    clearTimeout(openTimerRef.current);
    openTimerRef.current = setTimeout(() => {
      setAnimatingDay(null);
      setSelectedDay(day);
    }, 620);
  };

  const handleClaimGift = async () => {
    if (!selectedGift || !selectedGift.reclamable || isSelectedGiftClaimed || claiming) {
      return;
    }
    setClaiming(true);
    try {
      await claimDayGift(selectedGift);
      confetti({
        particleCount: 70,
        spread: 75,
        origin: { y: 0.65 },
        colors: ['#ff69b4', '#ffd1e8', '#ffffff', '#e6398f'],
      });
    } catch (err) {
      setNotice(err.message);
    } finally {
      setClaiming(false);
    }
  };

  return (
    <section className="calendar-page">
      <div className="advent-house">
        {/* Decorative Barbie-pink gingerbread roof inspired by reference photo */}
        <div className="house-roof">
          <div className="roof-chimney" aria-hidden="true" />
          <div className="roof-emblem" aria-hidden="true">♥</div>
          <p className="roof-eyebrow">Edición Navideña Rosa</p>
          <h1 className="roof-title">Calendario de Adviento</h1>
          <div className="roof-meta">
            <span className="roof-pill">Hoy: {formatDate(todayDate)}</span>
            <span className="roof-pill">
              Abiertos: {openedDays.length} / 24
            </span>
            {isAdmin && (
              <span className="roof-pill roof-pill-admin">
                Modo Admin (sin guardado)
              </span>
            )}
          </div>
          <div className="roof-frosting" aria-hidden="true" />
        </div>

        {notice && (
          <div className="calendar-notice" role="status">
            {notice}
          </div>
        )}

        {/* Candy-cane framed 24-day grid */}
        <div className="advent-frame">
          <div className="advent-grid">
            {ADVENT_DAYS.map(({ day, label, tone }) => {
              const unlocked = isDayUnlocked(day, todayDate, isAdmin);
              const opened = openedDays.includes(day);

              return (
                <AdventDoor
                  key={day}
                  day={day}
                  label={label}
                  tone={tone}
                  isOpened={opened}
                  isLocked={!unlocked}
                  isAnimating={animatingDay === day}
                  isShaking={shakingDay === day}
                  onSelect={handleSelectDay}
                />
              );
            })}
          </div>
        </div>
      </div>

      {/* Reusable modal rendering dynamic gift + description + optional claim action */}
      <Modal
        isOpen={selectedDay !== null}
        onClose={() => setSelectedDay(null)}
        title={selectedDay ? `Día ${selectedDay} de Diciembre` : ''}
      >
        <div className="modal-gift-content">
          <RegaloRenderer regalo={selectedGift} />
          {selectedGift?.descripcion && (
            <p className="modal-gift-description">{selectedGift.descripcion}</p>
          )}
          {selectedGift?.reclamable && (
            <div className="modal-claim-bar">
              {isSelectedGiftClaimed ? (
                <span className="claim-done-badge">
                  <Check size={17} /> ¡Regalo reclamado!
                </span>
              ) : (
                <button
                  type="button"
                  className="btn btn-primary claim-action-btn"
                  onClick={handleClaimGift}
                  disabled={claiming}
                >
                  <Gift size={17} />
                  <span>{claiming ? 'Reclamando...' : 'Reclamar regalo'}</span>
                </button>
              )}
            </div>
          )}
        </div>
      </Modal>
    </section>
  );
}
