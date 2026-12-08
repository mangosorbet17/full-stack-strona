import React from 'react';
import { createRoot } from 'react-dom/client';
import { Hero } from './Hero';
import { Gallery } from './Gallery';
import { PhotoStories } from './PhotoStories';
import './style.css';

function App() {
  return (
    <main>
      <Hero />
      <Gallery />
      <PhotoStories />
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
