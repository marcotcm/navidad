import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Music, Pause, Play, Volume2 } from 'lucide-react';
import { getAssetFileName, resolveAsset } from '../../utils/resolveAsset';

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

/**
 * Animated Barbie-pink audio player for gift audio files stored in src/assets/.
 */
export function RegaloAudio({ data }) {
  const audioRef = useRef(null);
  const audioUrl = resolveAsset(data?.audio);
  const expectedFile = getAssetFileName(data?.audio);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const audioEl = audioRef.current;
    return () => {
      if (audioEl) {
        audioEl.pause();
      }
    };
  }, []);

  const togglePlay = async () => {
    const audioEl = audioRef.current;
    if (!audioEl || !audioUrl) return;

    if (isPlaying) {
      audioEl.pause();
      setIsPlaying(false);
    } else {
      try {
        await audioEl.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    }
  };

  const handleSeek = (event) => {
    const audioEl = audioRef.current;
    if (!audioEl) return;
    const nextTime = Number(event.target.value);
    audioEl.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  const bars = [14, 24, 18, 28, 16, 22, 12];

  return (
    <div className="regalo-card regalo-audio">
      <div className="audio-stage">
        <motion.div
          className="audio-vinyl"
          animate={isPlaying ? { rotate: 360 } : { rotate: 0 }}
          transition={
            isPlaying
              ? { repeat: Infinity, duration: 4, ease: 'linear' }
              : { duration: 0.4 }
          }
        >
          <div className="audio-vinyl-inner">
            <Music size={24} />
          </div>
        </motion.div>

        <div className="audio-bars" aria-hidden="true">
          {bars.map((height, idx) => (
            <motion.span
              key={idx}
              className="audio-bar"
              animate={
                isPlaying
                  ? { height: [8, height, 10, height - 4, 8] }
                  : { height: 8 }
              }
              transition={
                isPlaying
                  ? {
                      repeat: Infinity,
                      duration: 0.9 + idx * 0.1,
                      ease: 'easeInOut',
                    }
                  : { duration: 0.25 }
              }
            />
          ))}
        </div>
      </div>

      <h3 className="regalo-title">{data?.titulo || 'Audio Especial'}</h3>
      {data?.subtitulo && <p className="regalo-subtitle">{data.subtitulo}</p>}

      {audioUrl ? (
        <div className="audio-controls-box">
          <audio
            ref={audioRef}
            src={audioUrl}
            onTimeUpdate={() =>
              setCurrentTime(audioRef.current?.currentTime || 0)
            }
            onLoadedMetadata={() =>
              setDuration(audioRef.current?.duration || 0)
            }
            onEnded={() => setIsPlaying(false)}
          />

          <motion.button
            type="button"
            className="audio-play-btn"
            whileTap={{ scale: 0.92 }}
            whileHover={{ scale: 1.05 }}
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pausar audio' : 'Reproducir audio'}
          >
            {isPlaying ? <Pause size={22} /> : <Play size={22} />}
            <span>{isPlaying ? 'Pausar' : 'Reproducir'}</span>
          </motion.button>

          <div className="audio-progress-wrap">
            <Volume2 size={16} />
            <input
              type="range"
              min={0}
              max={duration || 0}
              step={0.1}
              value={currentTime}
              onChange={handleSeek}
              className="audio-range"
              aria-label="Progreso del audio"
            />
            <span className="audio-time">
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>
          </div>
        </div>
      ) : (
        <div className="asset-missing-box">
          <p>
            Coloca el archivo <code>{expectedFile}</code> dentro de{' '}
            <code>src/assets/</code> para reproducirlo aquí.
          </p>
        </div>
      )}
    </div>
  );
}
