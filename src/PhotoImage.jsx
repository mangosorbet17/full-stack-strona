import React from 'react';

export function PhotoImage({ photo, sizes, loading }) {
  return (
    <img src={photo.src} srcSet={photo.srcSet} sizes={sizes} width={photo.width} draggable={false}
      height={photo.height} alt={photo.alt} loading={loading} decoding="async" />
  );
}
