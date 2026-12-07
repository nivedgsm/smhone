'use client';

import {useEffect,useRef,useState,type ReactNode} from 'react';

export function RecentWorkCard({href,preview,label,children}:{href?:string;preview?:string;label?:string;children:ReactNode}) {
  const [active,setActive] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  function start(pointer: string) {
    if (!preview || pointer !== 'mouse' || !matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return;
    timer.current = setTimeout(() => setActive(true), 150);
  }

  function stop() {
    clearTimeout(timer.current);
    setActive(false);
  }

  const Tag = href ? 'a' : 'article';
  return <Tag href={href} data-case-card={href} aria-label={href?label:undefined} className="recent-work-card" onPointerEnter={event => start(event.pointerType)} onPointerLeave={stop} onPointerCancel={stop}>
    {children}
    {active&&<video className="recent-work-preview" src={preview} autoPlay muted playsInline loop aria-hidden="true"
      onPlaying={event => {event.currentTarget.dataset.playing = 'true';}} onError={stop}/>}
  </Tag>;
}
