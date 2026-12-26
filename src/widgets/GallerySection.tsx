import React, { useState } from 'react';
import { IframeModal } from '../shared/IframeModal';
import { Play, ArrowUpRight } from 'lucide-react';
import { useGalleryItems, type GalleryItemData } from '@/shared/hooks';
import { getYouTubeEmbedUrl } from '../shared/lib/utils';

export const GallerySection: React.FC = () => {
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

  const media = galleryItems.filter(item => item.type === 'youtube' ? item.youtubeUrl :
    item.type === 'video' ? item.videoUrl : item.imageUrl).slice(0, 6);

  if (!isLoading && !error && !media.length) return null;

  return (
    <section id="galeria" className="chapter">
      <div className="wrap">
        <div className="chapter-head">
          <h2>Vida da igreja</h2>
          <a className="inline-link" href="/galeria">Ver galeria <ArrowUpRight /></a>
        </div>
        {isLoading ? <p>A carregar galeria…</p> : media.length ? (
          <div className="album">
            {media.map(item => {
              const preview = item.thumbnailUrl || item.imageUrl;
              return (
                <button key={item._id} onClick={() => openModal(item)} aria-haspopup="dialog">
                  {preview && <img alt="" loading="lazy" src={preview} />}
                  <span>{item.type !== 'image' && <Play size={18} />}{item.title || 'Abrir registo'}</span>
                </button>
              );
            })}
          </div>
        ) : <p>{error ? 'Não foi possível carregar a galeria.' : 'Ainda não há registos publicados.'}</p>}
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
