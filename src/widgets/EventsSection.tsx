import { useFeaturedEvents } from '@/shared/hooks';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const calendarDate = new Intl.DateTimeFormat('pt-MZ', {
  day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
});

export function EventsSection() {
  const { events, isLoading, error } = useFeaturedEvents();
  if (!isLoading && !error && !events.length) return null;
  return (
    <section id="eventos" className="paper">
      <div className="wrap split">
        <div>
          <p className="rubric">Agenda</p>
          <h2>Próximos eventos</h2>
          <Link className="inline-link" to="/calendario">Ver calendário <ArrowUpRight /></Link>
        </div>
        {isLoading ? <p>A carregar eventos…</p> : events.length ? (
          <ul>{events.map(event => (
            <li key={event._id || event.date + event.title}>
              <time dateTime={event.date}>{calendarDate.format(new Date(event.date))}</time>
              <div>{event.title}<small>{event.location}</small></div>
              <b>{event.time}</b>
            </li>
          ))}</ul>
        ) : <p>{error ? 'Não foi possível carregar a agenda.' : 'Não há eventos em destaque neste momento.'}</p>}
      </div>
    </section>
  );
}
