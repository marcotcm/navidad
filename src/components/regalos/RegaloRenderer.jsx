import { RegaloAudio } from './RegaloAudio';
import { RegaloCarrusel } from './RegaloCarrusel';
import { RegaloCarta } from './RegaloCarta';
import { RegaloCuestionario } from './RegaloCuestionario';
import { RegaloEntradas } from './RegaloEntradas';
import { RegaloEscenaNavidena } from './RegaloEscenaNavidena';
import { RegaloRaspado } from './RegaloRaspado';

const GIFT_COMPONENTS = {
  audio: RegaloAudio,
  carrusel: RegaloCarrusel,
  carta: RegaloCarta,
  entradas: RegaloEntradas,
  cuestionario: RegaloCuestionario,
  raspado: RegaloRaspado,
  escena_navidena: RegaloEscenaNavidena,
};

/**
 * Dynamically selects and renders the gift component for a calendar day.
 */
export function RegaloRenderer({ regalo }) {
  if (!regalo) {
    return (
      <div className="regalo-card">
        <p className="regalo-subtitle">No hay regalo configurado para este día.</p>
      </div>
    );
  }

  const GiftComponent = GIFT_COMPONENTS[regalo.tipo];

  if (!GiftComponent) {
    return (
      <div className="regalo-card">
        <p className="regalo-subtitle">
          Tipo de regalo desconocido: <code>{regalo.tipo}</code>
        </p>
      </div>
    );
  }

  return <GiftComponent data={regalo.data} />;
}
