import React from 'react';

export function photoUrl(photo) {
  const src = photo?.src?.trim();
  return src?.startsWith('/') && !src.startsWith('//')
    ? `${import.meta.env.BASE_URL}${src.slice(1)}`
    : src;
}

export function Sources({ sources }) {
  return <div className="sources">Источники: {sources.map((source, i) => <React.Fragment key={source.url}>{i > 0 && ' · '}<a href={source.url} target="_blank" rel="noreferrer">{source.title}</a></React.Fragment>)}</div>;
}

export function PhotoCredit({ photo }) {
  if (!photo?.src?.trim()) return null;
  return <figcaption>Фото: <a href={photo.sourceUrl} target="_blank" rel="noreferrer">{photo.title || 'источник'}</a>{photo.author && <> — {photo.author}</>}{photo.license && <> · {photo.licenseUrl ? <a href={photo.licenseUrl} target="_blank" rel="noreferrer">{photo.license}</a> : photo.license}</>}</figcaption>;
}

export function Photo({ photo }) {
  const src = photoUrl(photo);
  if (!src) return <p className="photo-unavailable">Фотография пока недоступна.</p>;
  return <figure><img src={src} alt={photo.alt} loading="lazy" /><PhotoCredit photo={photo} /></figure>;
}
