import { useEffect, useRef, useState } from 'react';
import sora from '../assets/home/social-sora.jpeg';
import chevap from '../assets/home/social-chevap.jpeg';
import joker from '../assets/home/social-joker.jpeg';
import yun from '../assets/home/social-yun.jpeg';
import './SocialFeeds.css';

const feeds = [
  { name: 'Sora Sushi', category: 'Gastronomija', image: sora, offset: '-40.5%', alt: 'Instagram feed Sora Sushi: sushi fotografije i kreativne kompozicije u crvenim i crnim tonovima.' },
  { name: 'Chevap', category: 'Gastronomija', image: chevap, offset: '-14.9%', alt: 'Instagram feed Chevap: burgeri, jela s roštilja i kreativne objave u toplim tonovima.' },
  { name: 'Fitness Centar Joker', category: 'Fitness & lifestyle', image: joker, offset: '-39.7%', alt: 'Instagram feed Fitness Centra Joker: treninzi, sportaši i motivacijski sadržaj.' },
  { name: 'Yun Chinese Food', category: 'Gastronomija', image: yun, offset: '-39.3%', alt: 'Instagram feed Yun Chinese Fooda: kineska jela, restorani i kreativne objave u crvenim i žutim tonovima.' },
];

export default function SocialFeeds() {
  const showcaseRef = useRef(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotion = () => setReducedMotion(media.matches);
    updateMotion();
    media.addEventListener('change', updateMotion);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.2 });
    observer.observe(showcaseRef.current);
    return () => {
      media.removeEventListener('change', updateMotion);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!visible || paused || hovered || focused || reducedMotion) return undefined;
    const timer = window.setTimeout(() => setActive((index) => (index + 1) % feeds.length), 1500);
    return () => window.clearTimeout(timer);
  }, [active, visible, paused, hovered, focused, reducedMotion]);

  return (
    <div
      ref={showcaseRef}
      className="social-feeds"
      role="region"
      aria-roledescription="slideshow"
      aria-label="Primjeri Instagram feedova naših klijenata"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}
    >
      <div className="social-feeds__card">
        <div className="social-feeds__eyebrow"><span aria-hidden="true" />Sadržaj koji privlači.</div>
        <div className="social-feeds__slides">
          {feeds.map((feed, index) => (
            <figure key={feed.name} className={`social-feeds__slide${active === index ? ' is-active' : ''}`} aria-hidden={active !== index}>
              <figcaption className="social-feeds__caption">
                <strong>{feed.name}</strong><span>{feed.category}</span>
              </figcaption>
              <div className="social-feeds__crop" style={{ '--feed-offset': feed.offset }}>
                <img src={feed.image} alt={feed.alt} loading="lazy" decoding="async" />
              </div>
            </figure>
          ))}
        </div>
        <div className="social-feeds__controls">
          <div className="social-feeds__selectors" aria-label="Odabir feeda">
            {feeds.map((feed, index) => (
              <button key={feed.name} type="button" aria-label={`Prikaži feed: ${feed.name}`} aria-pressed={active === index} onClick={() => setActive(index)}>
                <span aria-hidden="true" />
              </button>
            ))}
          </div>
          <div className="social-feeds__status">
            <span className="social-feeds__count" aria-hidden="true">{String(active + 1).padStart(2, '0')} / {String(feeds.length).padStart(2, '0')}</span>
            {!reducedMotion && <button className="social-feeds__pause" type="button" onClick={() => setPaused(!paused)} aria-label={paused ? 'Pokreni automatsku izmjenu' : 'Pauziraj automatsku izmjenu'}>{paused ? '▶' : 'Ⅱ'}</button>}
          </div>
        </div>
      </div>
    </div>
  );
}
