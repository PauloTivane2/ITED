import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { useHeroData } from '@/shared/hooks';

// The tent is the manual's original gold symbol. Fine lines echo its silhouette.
function Tent() {
  return (
    <svg viewBox="0 0 540 420" aria-hidden="true" className="tent" fill="none">
      <g stroke="#D2AB68" strokeWidth=".8">
        <circle cx="270" cy="210" r="187" opacity=".6" />
        <circle cx="270" cy="210" r="179" opacity=".25" />
        {Array.from({length: 120}, (_, i) =>
          <path key={i} transform={`rotate(${i * 3} 270 210)`}
            d={i % 5 ? 'M270 37V90' : 'M270 37V105'} opacity={i % 5 ? .42 : .9} />
        )}
      </g>
      <path fill="#0B132B" d="M0 280Q90 316 270 289T540 267V420H0Z" />
      <image href="/favicon.svg" x="122" y="98" width="296" height="201.45" />
      <g stroke="#E5C368" strokeWidth=".9">
        {Array.from({length: 19}, (_, i) =>
          <path key={i} opacity={1 - i * .045}
            d={`M${i*8} ${281+i*3} Q135 ${270+i*6} 270 ${293+i*5} T${540-i*8} ${263+i*6}`} />
        )}
      </g>
    </svg>
  );
}

export function HeroSection() {
  const { heroData: data } = useHeroData();
  return (
    <section className="welcome">
      <div className="wrap">
        <div>
          <p className="rubric">{data?.badge || 'Igreja Internacional · Beira, Moçambique'}</p>
          <h1>Tenda do Encontro <em>com Deus</em></h1>
          <p className="intro">{data?.subtitle || 'Junte-se a nós para orar, ouvir a Palavra e partilhar a fé em comunidade, no bairro de Matacuane.'}</p>
          <div className="actions">
            <Link to="/#horarios">{data?.ctaPrimaryLabel || 'Horários dos cultos'} <ArrowDown /></Link>
            <Link to="/#sobre">{data?.ctaSecondaryLabel || 'Conheça a igreja'} <ArrowUpRight /></Link>
          </div>
        </div>
        <Tent />
      </div>
      <figure className="wrap">
        <blockquote>“{data?.bibleText || 'E falava o Senhor a Moisés face a face, como qualquer fala com o seu amigo.'}”</blockquote>
        <figcaption className="rubric">{data?.bibleReference || 'Êxodo 33:11'}</figcaption>
      </figure>
    </section>
  );
}
