type Props = { src: string; alt?: string; className?: string };

export function Photo({ src, alt = '', className = '' }: Props) {
  const sanity = src.startsWith('https://cdn.sanity.io/images/') && !src.includes('?') && !src.endsWith('.svg');
  const resize = (width: number) => src + '?w=' + width + '&fit=max&auto=format';
  return <img className={'ited-photo ' + className} loading="lazy" decoding="async" alt={alt}
    src={sanity ? resize(640) : src}
    srcSet={sanity ? [160, 320, 480, 640, 960].map(w => resize(w) + ' ' + w + 'w').join(', ') : undefined}
    sizes={className === 'directory-photo' ? '(max-width: 600px) 80px, 148px' : '(max-width: 480px) 90vw, 420px'}
    onError={e => { e.currentTarget.hidden = true; }} />;
}
