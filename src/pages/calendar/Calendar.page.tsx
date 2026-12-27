import { Directory } from '@/shared/Directory';
import { maputoDate } from '@/shared/lib/maputoDate';
import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight,  } from 'lucide-react';
import { sanityClient, queries } from '../../cms/sanity/client';

const MONTH_NAMES = ['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
const DAY_NAMES = ['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'];

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}
function getFirstDay(year: number, month: number) {
  return new Date(year, month, 1).getDay();
}

export const CalendarPage: React.FC = () => {
  const todayKey = maputoDate();
  const today = new Date(todayKey + 'T12:00');
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [events, setEvents] = useState<any[]>([]);
  const [failed, setFailed] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    const fetchEvents = async () => {
      try {
        const startDate = String(viewYear).padStart(4, '0') + '-' + String(viewMonth + 1).padStart(2, '0') + '-01';
        setIsLoading(true);
        setFailed(false);
        setEvents([]);
        const result = await sanityClient.fetch(queries.upcomingEvents, { today: startDate });
        if (isMounted && result) {
          setEvents(result);
        }
      } catch {
        if (isMounted) setFailed(true);
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };
    fetchEvents();
    return () => {
      isMounted = false;
    };
  }, [viewMonth, viewYear]);

  const daysInMonth = getDaysInMonth(viewYear, viewMonth);
  const firstDay = getFirstDay(viewYear, viewMonth);

  const prevMonth = () => {
    setSelectedDate(null);
    if (viewMonth === 0) { setViewMonth(11); setViewYear(y => y - 1); }
    else setViewMonth(m => m - 1);
  };
  const nextMonth = () => {
    setSelectedDate(null);
    if (viewMonth === 11) { setViewMonth(0); setViewYear(y => y + 1); }
    else setViewMonth(m => m + 1);
  };

  const eventsThisMonth = events.filter(e => {
    const d = new Date(e.date + 'T12:00');
    return d.getFullYear() === viewYear && d.getMonth() === viewMonth;
  });

  const eventsByDate: Record<string, any[]> = {};
  events.forEach(e => {
    if (!eventsByDate[e.date]) eventsByDate[e.date] = [];
    eventsByDate[e.date].push(e);
  });

  const selectedEvents = selectedDate ? (eventsByDate[selectedDate] || []) : null;
  const upcomingEvents = events.filter(e => e.date >= todayKey && !eventsThisMonth.includes(e)).slice(0, 4).sort((a,b) => a.date.localeCompare(b.date));

  const pad = (n: number) => String(n).padStart(2, '0');
  const dateStr = (day: number) => `${viewYear}-${pad(viewMonth + 1)}-${pad(day)}`;

  const list = selectedEvents ?? eventsThisMonth;
  const label = selectedDate ? Number(selectedDate.slice(-2)) + ' de ' + MONTH_NAMES[viewMonth].toLowerCase() : 'Eventos do mês';

  return (
    <Directory title="Calendário" path="/calendario" description="Agenda de cultos e eventos da ITED.">
      <div className="agenda-layout">
        <div>
          <div className="month-bar">
            <button aria-label="Mês anterior" onClick={prevMonth}><ChevronLeft size={20} /></button>
            <h2 aria-live="polite">{MONTH_NAMES[viewMonth]} {viewYear}</h2>
            <button aria-label="Mês seguinte" onClick={nextMonth}><ChevronRight size={20} /></button>
          </div>
          <div className="month-days">
            {DAY_NAMES.map(name => <span key={name}>{name}</span>)}
            {Array.from({ length: daysInMonth }, (_, i) => {
              const ds = dateStr(i + 1);
              const count = eventsByDate[ds]?.length || 0;
              return <button key={ds} style={i === 0 ? { gridColumnStart: firstDay + 1 } : undefined}
                aria-label={`${i + 1} de ${MONTH_NAMES[viewMonth]} de ${viewYear}${count ? ', com eventos' : ''}`}
                aria-current={ds === todayKey ? 'date' : undefined}
                aria-pressed={ds === selectedDate} data-event={count > 0}
                onClick={() => setSelectedDate(ds === selectedDate ? null : ds)}>
                {i + 1}
              </button>;
            })}
          </div>
        </div>
        <div className="agenda-list" aria-live="polite">
          <h2>{label}</h2>
          {selectedDate && <button className="inline-link" onClick={() => setSelectedDate(null)}>Ver mês completo</button>}
          {isLoading ? <p>A carregar eventos…</p> : failed ? <p>Não foi possível consultar a agenda.</p> : <>
            {!list.length && <p>{selectedDate ? 'Sem eventos neste dia.' : 'Sem eventos publicados para este mês.'}</p>}
            {list.map(e => <article key={e._id}>
              <time dateTime={e.date}>{Number(e.date.slice(-2))} {MONTH_NAMES[viewMonth].slice(0,3)} {e.time}</time>
              <h3>{e.title}</h3>
              {e.location && <p>{e.location}</p>}
              {e.description && <p>{e.description}</p>}
            </article>)}
            {!selectedDate && upcomingEvents.length > 0 && <>
              <h3>Próximos eventos</h3>
              {upcomingEvents.map(e => <button key={e._id} className="inline-link" onClick={() => {
                setViewYear(Number(e.date.slice(0,4)));
                setViewMonth(Number(e.date.slice(5,7)) - 1);
                setSelectedDate(e.date);
              }}>{e.date.split('-').reverse().join('/')} · {e.title}</button>)}
            </>}
          </>}
          <a className="inline-link" href="/#horarios">Horários dos cultos →</a>
        </div>
      </div>
    </Directory>
  );
};

export default CalendarPage;
