import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Directory } from '@/shared/Directory';
import { Photo } from '@/shared/Photo';
import { useMinistries } from '@/shared/hooks';

export const MinistriesPage: React.FC = () => {
  const { ministries, isLoading, error } = useMinistries();
  const [selected, setSelected] = useState('Todos');

  const categories = ['Todos', 'Infantil', 'Jovens', 'Social', 'Louvor', 'Oração', 'Família', 'Ensino'];
  
  const filtered = selected === 'Todos' ? ministries : ministries.filter(m => {
      const t = (m.title || '').toLowerCase();
      if (selected === 'Infantil') return t.includes('infantil') || t.includes('criança');
      if (selected === 'Jovens') return t.includes('jovem') || t.includes('adolescente');
      if (selected === 'Social') return t.includes('social') || t.includes('ajuda');
      if (selected === 'Louvor') return t.includes('louvor') || t.includes('música') || t.includes('adoração');
      if (selected === 'Oração') return t.includes('oração') || t.includes('intercessão');
      if (selected === 'Família') return t.includes('casal') || t.includes('família');
      if (selected === 'Ensino') return t.includes('bíblia') || t.includes('ensino');
      return false;
  });

  return (
    <Directory title="Ministérios" path="/ministerios" description="Conheça os ministérios da ITED e saiba como participar.">
      {ministries.length > 1 && <div className="album-tabs" role="group" aria-label="Filtrar ministérios">
        {categories.map(cat => <button key={cat} aria-pressed={selected === cat} onClick={() => setSelected(cat)}>{cat}</button>)}
      </div>}
      {isLoading ? <p>A carregar ministérios…</p> : error ? <p>Não foi possível consultar os ministérios.</p> :
        !filtered.length ? <p>Sem ministérios nesta categoria.</p> :
        <div className="ministries">{filtered.map(m => <article key={m._id || m.title}>
          {m.image && <Photo className="directory-photo" src={m.image} />}
          <h3>{m.title}</h3>
          <p>{m.description}</p>
        </article>)}</div>}
      <Link className="inline-link" to="/#contato">Quero participar →</Link>
    </Directory>
  );
};

export default MinistriesPage;
