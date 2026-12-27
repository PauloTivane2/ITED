import { Photo } from '@/shared/Photo';
import { useMinistries } from '@/shared/hooks';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export function MinistriesList() {
  const { ministries, isLoading, error } = useMinistries();
  return (
    <section id="ministerios" className="chapter">
      <div className="wrap">
        <div className="chapter-head">
          <h2>Ministérios</h2>
          <Link className="inline-link" to="/ministerios">Ver ministérios <ArrowUpRight /></Link>
        </div>
        {isLoading ? <p>A carregar ministérios…</p> : ministries.length ? (
          <div className="ministries">
            {ministries.map(item => (
              <article key={item._id || item.title}>
                {item.image && <Photo className="directory-photo" src={item.image} />}
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        ) : <p>{error ? 'Não foi possível carregar os ministérios.' : 'Ainda não há ministérios publicados.'}</p>}
      </div>
    </section>
  );
}
