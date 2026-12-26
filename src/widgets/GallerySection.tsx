import { Link } from 'react-router-dom';
import React, { useState } from 'react';
import { IframeModal } from '../shared/IframeModal';
import { Play, ArrowUpRight } from 'lucide-react';
import { useGalleryItems, type GalleryItemData } from '@/shared/hooks';
import { getYouTubeEmbedUrl } from '../shared/lib/utils';

export const GallerySection: React.FC<{ full?: boolean }> = ({ full = false }) => {
  const [album, setAlbum] = useState('');
  const [modalState, setModalState] = useState<{ isOpen: boolean; url: string; title: string; poster?: string }>({
    isOpen: false,
    url: '',
    title: '',
    poster: '',
  });

  const { galleryItems, isLoading, error } = useGalleryItems();

  const openModal = (item: GalleryItemData) => {
    let targetUrl = '';
    
    if (item.type === 'youtube') targetUrl = getYouTubeEmbedUrl(item.youtubeUrl || '');
    else if (item.type === 'video') targetUrl = item.videoUrl || '';
    else targetUrl = item.imageUrl || '';

    setModalState({ 
      isOpen: true, 
      url: targetUrl, 
      title: item.title || item.albumTitle || '', 
      poster: item.thumbnailUrl || item.imageUrl || '' 
    });
  };

  const closeModal = () => {
    setModalState(prev => ({ ...prev, isOpen: false }));
  };

  const available = galleryItems.filter(item => item.type === 'youtube' ? item.youtubeUrl :
    item.type === 'video' ? item.videoUrl : item.imageUrl);
  const albums = Array.from(new Set(available.map(item => item.albumTitle || 'Outros')));
  const media = !full ? available.slice(0, 6) : album
    ? available.filter(item => (item.albumTitle || 'Outros') === album)
    : available;

  if (!full && !media.length) return null;

  return (
    <section id="galeria" className="chapter">
      <div className="wrap">
        {full ? (
          <header className="ited-title">
            <Link className="rubric" to="/">Início</Link>
            <h1>Galeria</h1>
            {albums.length > 1 && (
              <div className="album-tabs" role="group" aria-label="Filtrar por álbum">
                {['', ...albums].map(label => (
                  <button key={label} aria-pressed={album === label} onClick={() => setAlbum(label)}>
                    {label || 'Todos'}
                  </button>
                ))}
              </div>
            )}
          </header>
        ) : (
          <div className="chapter-head">
            <h2>Vida da igreja</h2>
            <Link className="inline-link" to="/galeria">Ver galeria <ArrowUpRight /></Link>
          </div>
        )}
        {isLoading ? <p>A carregar galeria…</p> : media.length ? (
          <div className="album">
            {media.map(item => {
              const preview = item.thumbnailUrl || item.imageUrl;
              return (
                <button key={JSON.stringify([item.albumTitle, item._id])} onClick={() => openModal(item)} aria-haspopup="dialog">
                  {preview && <img alt="" loading="lazy" src={preview} onError={e => { e.currentTarget.hidden = true; }} />}
                  <span>{item.type !== 'image' && <Play size={18} />}{item.title || 'Abrir registo'}</span>
                </button>
              );
            })}
          </div>
        ) : <div role="status">
          <p>{error ? 'Não foi possível carregar a galeria.' : 'Ainda não há fotografias ou vídeos publicados.'}</p>
          {error ? <button className="inline-link" onClick={() => window.location.reload()}>Tentar novamente</button> :
            <Link className="inline-link" to="/calendario">Consultar calendário <ArrowUpRight /></Link>}
        </div>}
      </div>
      <IframeModal 
        isOpen={modalState.isOpen} 
        onClose={closeModal} 
        url={modalState.url} 
        title={modalState.title} 
        poster={modalState.poster}
      />
    </section>
  );
};
