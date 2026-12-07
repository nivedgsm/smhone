'use client';
import { useEffect, useRef } from 'react';
export function TurnstileChallenge() { const ref = useRef<HTMLDivElement>(null); useEffect(() => { const key = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY; if (!key)
    return; let id: string | undefined; let dead = false; type Widget = {
    render: (e: HTMLElement, o: object) => string;
    remove: (s: string) => void;
}; const w = window as unknown as {
    turnstile?: Widget;
}; const render = () => { if (!dead && ref.current && w.turnstile && !id)
    id = w.turnstile.render(ref.current, { sitekey: key, theme: 'auto' }); }; let script = document.querySelector<HTMLScriptElement>('#turnstile'); if (!script) {
    script = document.createElement('script');
    script.id = 'turnstile';
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    script.async = true;
    document.head.append(script);
} script.addEventListener('load', render); render(); return () => { dead = true; script?.removeEventListener('load', render); if (id)
    w.turnstile?.remove(id); }; }, []); return <div ref={ref}/>; }
