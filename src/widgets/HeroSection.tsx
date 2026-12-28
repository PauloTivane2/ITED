import { directions } from '@/shared/lib/directions';
import type { HeroData } from '@/shared/hooks';
import { Link } from 'react-router-dom';
import { ArrowDown, Navigation } from 'lucide-react';

export function HeroSection({ heroData }: { heroData?: HeroData | null }) {
  return (
    <section className="welcome" aria-labelledby="church-name">
      <div className="wrap">
        <div className="imprint">
          <span>Igreja Internacional</span>
          <span>Beira, Moçambique</span>
        </div>
        <div className="opening">
          <h1 id="church-name">Tenda do <span>Encontro</span> <span>com Deus</span></h1>
          <div className="visit">
            <p>{heroData?.subtitle || 'Reunimo-nos no bairro de Matacuane, na Beira. Venha participar num dos nossos cultos.'}</p>
            <div className="actions">
              <Link to="/#horarios">Horários <ArrowDown /></Link>
              <a href={directions()} aria-label="Como chegar à ITED no Google Maps" target="_blank" rel="noopener noreferrer">Como chegar <Navigation aria-hidden /></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
