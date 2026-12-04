import { useState } from 'react';
import { Gift } from 'lucide-react';
import { useApp } from '../hooks/useApp';
import { formatDate } from '../utils/formatDate';
import { Button } from './Button';
import { Modal } from './Modal';

/**
 * Top Barbie-pink navigation bar with claimed gifts modal button.
 */
export function Navbar() {
  const { user, claimedGifts, logout } = useApp();
  const [isClaimedOpen, setIsClaimedOpen] = useState(false);

  return (
    <>
      <header className="navbar">
        <div className="navbar-brand">
          <span className="navbar-bow" aria-hidden="true">🎀</span>
          <span>Barbie Advent</span>
        </div>

        {user && (
          <div className="navbar-user">
            <button
              type="button"
              className="navbar-claimed-btn"
              onClick={() => setIsClaimedOpen(true)}
            >
              <Gift size={16} />
              <span>Regalos reclamados</span>
              <span className="claimed-count-badge">{claimedGifts.length}</span>
            </button>

            <span className="navbar-greeting">
              Hola, <strong>{user.username}</strong>
              {user.isAdmin && <span className="admin-tag">Admin</span>}
            </span>

            <Button variant="secondary" onClick={logout}>
              Cerrar sesión
            </Button>
          </div>
        )}
      </header>

      <Modal
        isOpen={isClaimedOpen}
        onClose={() => setIsClaimedOpen(false)}
        title="Regalos Reclamados"
      >
        {claimedGifts.length === 0 ? (
          <div className="claimed-empty">
            <Gift size={36} />
            <p>Aún no has reclamado ningún regalo.</p>
            <span>
              Abre los días con regalos reclamables y presiona &ldquo;Reclamar regalo&rdquo;.
            </span>
          </div>
        ) : (
          <ul className="claimed-list">
            {claimedGifts.map((item) => (
              <li key={item.id || item.dia} className="claimed-item">
                <div className="claimed-item-day">Día {item.dia}</div>
                <div className="claimed-item-info">
                  <strong>{item.titulo}</strong>
                  {item.descripcion && <p>{item.descripcion}</p>}
                  {item.claimedAt && (
                    <span className="claimed-item-date">
                      Reclamado el {formatDate(new Date(item.claimedAt))}
                    </span>
                  )}
                </div>
                <span className="claimed-item-status">Reclamado ✓</span>
              </li>
            ))}
          </ul>
        )}
      </Modal>
    </>
  );
}
