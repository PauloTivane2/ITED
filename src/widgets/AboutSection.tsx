import type { HeroData } from '@/shared/hooks';
import { urlFor } from '@/cms/sanity/client';
import { useAboutData } from '@/shared/hooks';

export function AboutSection({ heroData }: { heroData?: HeroData | null }) {
  const { aboutData: data } = useAboutData();
  const photo = data?.images?.find((item: {asset?: unknown}) => item?.asset);
  return (
    <section id="sobre" className="chapter">
      <div className="wrap split">
        <div>
          <p className="rubric">{data?.kicker || 'A nossa igreja'}</p>
          <h2>{data?.titleLine1 || 'Fundada na'} <em>{data?.titleHighlight1 || 'Palavra'}</em>,<br />
            {data?.titleLine2 || 'movida pelo'} <em>{data?.titleHighlight2 || 'amor'}</em>.</h2>
          {photo && <img className="portrait" loading="lazy" alt="" width="720" height="480"
            src={urlFor(photo).width(720).height(480).fit('crop').auto('format').url()} />}
        </div>
        <div className="story">
          <p>{data?.leadParagraph || 'A Igreja Internacional Tenda do Encontro com Deus tem a sua sede no bairro de Matacuane, na cidade da Beira.'}</p>
          <p>{data?.paragraph1 || 'Sob a liderança do Apóstolo Rev. Clemente Raiva, reunimo-nos para adorar a Deus, estudar a Bíblia e cuidar uns dos outros.'}</p>
          {data?.paragraph2 && <p>{data.paragraph2}</p>}
          {data?.pillars?.map((item: {title: string, description: string}) => (
            <details key={item.title}><summary>{item.title}</summary><p>{item.description}</p></details>
          ))}
        </div>
      </div>
      <figure className="wrap scripture">
        <blockquote>“{heroData?.bibleText || 'E falava o Senhor a Moisés face a face, como qualquer fala com o seu amigo.'}”</blockquote>
        <figcaption className="rubric">{heroData?.bibleReference || 'Êxodo 33:11'}</figcaption>
      </figure>
    </section>
  );
}
