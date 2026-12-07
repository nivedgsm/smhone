'use client';

import {type Lang} from '../../lib/content';
import {useEffect, useRef, useState} from 'react';

export function HeroLoop({poster,desktop,mobile,l}:{poster:string;desktop:string;mobile:string;l:Lang}) {
  const ref = useRef<HTMLVideoElement>(null);
  const manuallyPaused = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [available, setAvailable] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const connection = (navigator as Navigator & {connection?:{saveData?:boolean;effectiveType?:string}}).connection;
    let observer: IntersectionObserver | undefined;
    let visible = false;

    function sync() {
      if (!video) return;
      const opening = document.documentElement.dataset.homeIntro === 'opening';
      if (visible && !document.hidden && !manuallyPaused.current && !motion.matches && !opening) {
        void video.play().catch(() => {});
      } else {
        video.pause();
      }
    }

    function init() {
      if (!video || motion.matches || connection?.saveData || ['2g','slow-2g','3g'].includes(connection?.effectiveType || '')) return;
      const src = matchMedia('(max-width: 599px)').matches ? mobile : desktop;
      if (!src) return;
      video.src = src;
      setAvailable(true);
      observer = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        sync();
      }, {threshold: .2});
      observer.observe(video);
    }

    document.addEventListener('visibilitychange', sync);
    motion.addEventListener('change', sync);
    window.addEventListener('smh-hero-ready', sync);
    if (document.readyState === 'complete') init();
    else window.addEventListener('load', init, {once: true});

    return () => {
      observer?.disconnect();
      video.pause();
      document.removeEventListener('visibilitychange', sync);
      motion.removeEventListener('change', sync);
      window.removeEventListener('smh-hero-ready', sync);
      window.removeEventListener('load', init);
    };
  }, [desktop,mobile]);

  function togglePlayback() {
    const video = ref.current;
    if (!video) return;
    manuallyPaused.current = !video.paused;
    if (manuallyPaused.current) video.pause();
    else void video.play().catch(() => {});
  }

  return <>
    <video className="hero-video" ref={ref} muted playsInline loop preload="none" poster={poster || undefined}
      aria-hidden="true" data-started={started || undefined} onPlaying={() => {setStarted(true); setPlaying(true);}}
      onPause={() => setPlaying(false)}
      onError={() => {setStarted(false); setPlaying(false); setAvailable(false);}}/>
    {available && <button className="loop-toggle" onClick={togglePlayback}>
      {playing ? 'Ⅱ' : '▶'} {l === 'ar' ? (playing ? 'إيقاف مؤقت' : 'تشغيل') : (playing ? 'Pause loop' : 'Play loop')}
    </button>}
  </>;
}
