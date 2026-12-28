import { directions, sedeMap } from '@/shared/lib/directions';
import { RouteOptions } from '@/shared/RouteOptions';
import { Link } from 'react-router-dom';
import { useParishes } from '@/shared/hooks';
import { Photo } from '@/shared/Photo';
import { Directory } from '@/shared/Directory';

export function ParishesPage() {
  const { parishes, isLoading, error } = useParishes();
  const sede = parishes.find(p => p.isHeadquarters);
  const entries = sede ? [sede, ...parishes.filter(p => p !== sede)] : parishes;
  return (
    <Directory title="Paróquias" path="/paroquias" description="Moradas e contactos das paróquias da ITED.">
      {isLoading && <p role="status">A carregar paróquias…</p>}
      {error && <p role="status">Não foi possível consultar a lista de paróquias.</p>}
      <div className="parish-list">
        {!sede && !isLoading && <article>
          <h2>Sede central</h2>
          <p>Matacuane, Beira, Moçambique</p>
          <RouteOptions />
        </article>}
        {entries.map(p => {
          const map = p.googleMapsUrl?.startsWith('https://') ? p.googleMapsUrl : null;
          return <article key={p._id || p.name}>
            {p.image && <Photo src={p.image} className="directory-photo" />}
            {p.isHeadquarters && <p className="rubric">Sede central</p>}
            <h2>{p.name}</h2>
            {p.location && <p>{p.location}</p>}
            {p.leader && <p>Responsável — {p.leader}</p>}
            {p.description && <p>{p.description}</p>}
            <div className="actions">
              {p.phone ? <a href={'tel:' + p.phone.replace(/[^+0-9]/g, '')}>{p.phone}</a> : <Link to="/#contato">Contactos</Link>}
              {!p.isHeadquarters && p.location && <a href={directions(p.name + ', ' + p.location)} target="_blank" rel="noopener noreferrer">Como chegar ↗</a>}
              {map && <a href={map} target="_blank" rel="noopener noreferrer">Ver no mapa ↗</a>}
            </div>
            {p.isHeadquarters && <RouteOptions />}
          </article>;
        })}
      </div>
      <details className="sede-map">
        <summary>Ver mapa da sede na Beira</summary>
        <iframe title="Sede da ITED na Beira" loading="lazy" allowFullScreen
          src={sedeMap} />
      </details>
      <Link className="inline-link" to="/#contato">Contactar a igreja →</Link>
    </Directory>
  );
}

export default ParishesPage;
