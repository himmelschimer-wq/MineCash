import React from 'react';
import Hero from '../components/hero/Hero';

export default function Home({ ready = true }) {
  return <Hero ready={ready} />;
}
