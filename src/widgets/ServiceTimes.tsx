import { ArrowUpRight } from 'lucide-react';
import { useServices } from '@/shared/hooks';

export function ServiceTimes() {
  const { services, isLoading, error } = useServices();
  return (
    <section id="horarios" className="paper">
      <div className="wrap split">
        <div>
          <p className="rubric">Durante a semana</p>
          <h2>Horários dos cultos</h2>
          <p>Sede da ITED · Matacuane, Beira</p>
          <a className="inline-link" href="https://maps.app.goo.gl/Vn6iaZRVSL9f9Hg69" target="_blank" rel="noopener noreferrer">Ver no mapa <ArrowUpRight /></a>
        </div>
        <div aria-live="polite">
          {isLoading ? <p>A carregar horários…</p> : services.length ? (
            <ul>{services.map(service => (
              <li key={service._id || service.day + service.name}>
                <strong>{service.day}</strong>
                <div>{service.name}{service.description && <small>{service.description}</small>}</div>
                <b>{service.time}</b>
              </li>
            ))}</ul>
          ) : (
            <p>{error ? 'Não foi possível carregar os horários.' : 'Ainda não há horários publicados.'} <a className="inline-link" href="tel:+258848083482">Ligue para confirmar</a></p>
          )}
        </div>
      </div>
    </section>
  );
}
