import type { HeroData } from '@/shared/hooks';
import { Link } from 'react-router-dom';
import { ArrowDown, MapPin } from 'lucide-react';


export function HeroSection({ heroData }: { heroData?: HeroData | null }) {
  return (
    <section className="welcome">
      <div className="wrap">
        <div className="invitation">
          <p className="rubric">Igreja Internacional</p>
          <h1>Tenda do<br /> Encontro <em>com Deus</em></h1>
          <p className="intro">{heroData?.subtitle || 'Em Matacuane, na Beira, reunimo-nos para orar, estudar a Bíblia e cuidar uns dos outros.'}</p>
          <div className="actions">
            <Link to="/#horarios">Ver horários <ArrowDown size={17} /></Link>
            <a href="https://maps.app.goo.gl/Vn6iaZRVSL9f9Hg69" target="_blank" rel="noopener noreferrer"><MapPin size={17} /> Como chegar</a>
          </div>
        </div>
        <img className="woodcut" src="/encontro.webp" width="1536" height="1024" alt="" fetchPriority="high" />
      </div>
    </section>
  );
}
