import { useEffect, useState } from 'react';

// Captura con aviso de carga; si no se puede cargar, no deja un hueco roto.
export function Shot({ src, className }: { src?: string; className: string }) {
  const [state, setState] = useState<'loading' | 'ok' | 'failed'>('loading');
  useEffect(() => setState('loading'), [src]);
  if (!src || state === 'failed') return null;
  return (
    <img
      key={src}
      src={src}
      alt=""
      loading="lazy"
      ref={(img) => { if (img?.complete && img.naturalWidth) setState('ok'); }}
      onLoad={() => setState('ok')}
      onError={() => setState('failed')}
      className={`${className} ${state === 'loading' ? 'cargando' : ''}`}
    />
  );
}
