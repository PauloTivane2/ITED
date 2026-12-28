import { useState } from 'react';
import { Car, Footprints, Share2, Navigation } from 'lucide-react';
import { directions } from './lib/directions';

export function RouteOptions() {
  const [status, setStatus] = useState<'idle' | 'copied' | 'manual'>('idle');
  const url = directions();
  async function share() {
    setStatus('idle');
    if (navigator.share) {
      try {
        await navigator.share({ title: 'ITED · Matacuane, Beira', text: 'Como chegar à sede da ITED', url });
        return;
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setStatus('copied');
    } catch {
      setStatus('manual');
    }
  }

  return (
    <div className="route-options" role="group" aria-label="Percurso até à sede da ITED">
      <a className="route-main" href={url} target="_blank" rel="noopener noreferrer">
        <Navigation size={17} aria-hidden /> Como chegar
      </a>
      <div className="route-modes">
        <a href={directions(undefined, 'driving')} target="_blank" rel="noopener noreferrer">
          <Car size={17} aria-hidden /> De carro
        </a>
        <a href={directions(undefined, 'walking')} target="_blank" rel="noopener noreferrer">
          <Footprints size={17} aria-hidden /> A pé
        </a>
        <button type="button" onClick={share}><Share2 size={16} aria-hidden /> Partilhar</button>
      </div>
      <span role="status">{status === 'copied' ? 'Ligação copiada.' : ''}</span>
      {status === 'manual' && <label>Copie a ligação do percurso
        <input readOnly value={url} onFocus={e => e.currentTarget.select()} />
      </label>}
    </div>
  );
}
