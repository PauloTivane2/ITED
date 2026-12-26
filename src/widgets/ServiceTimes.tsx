import { ArrowUpRight } from 'lucide-react';
import { useServices } from '@/shared/hooks';
import { previousProgramme } from '../data/services';

export function ServiceTimes() {
  const { services, isLoading } = useServices();
  const schedule = services.length ? services : previousProgramme;
  return (
    <section id="horarios" className="programme" aria-labelledby="cultos">
      <div className="wrap">
        <div className="chapter-head">
          <h2 id="cultos">Horários dos cultos</h2>
          <a className="inline-link" href="/calendario">Calendário <ArrowUpRight size={17} /></a>
        </div>
        <div aria-live="polite" aria-busy={isLoading}>
          {isLoading ? <p>A consultar a programação…</p> : <>
            <ul>{schedule.map(service => (
              <li key={service._id || service.day + service.name}>
                <strong>{service.day}</strong>
                <b>{service.time}</b>
                <div>{service.name}{service.description && <small>{service.description}</small>}</div>
              </li>
            ))}</ul>
            {!services.length && <p className="notice">Horários da programação anterior. <a href="tel:+258848083482">Confirme por telefone</a> antes da visita.</p>}
          </>}
        </div>
      </div>
    </section>
  );
}
