'use client';
import dynamic from 'next/dynamic';
import { href, type Lang } from '../../lib/content';
import { useEffect, useRef, useState } from 'react';
const Mux = dynamic(() => import('@mux/mux-player-react'), { ssr: false, loading: () => <p role="status">…</p> });
export function Film({ id, poster, l, captionAr, captionEn, showreel = false }: {
    id: string;
    poster?: string;
    l: Lang;
    captionAr?: string;
    captionEn?: string;
    showreel?: boolean;
}) { const [open, setOpen] = useState(false); const dialog = useRef<HTMLDialogElement>(null); const trigger = useRef<HTMLButtonElement>(null); useEffect(() => { if (open && dialog.current && !dialog.current.open)
    dialog.current.showModal(); }, [open]); function close() { setOpen(false); trigger.current?.focus(); } return <><button ref={trigger} className={showreel ? 'button strong' : 'film-trigger'} onClick={() => setOpen(true)}>{!showreel && poster && <img src={poster} alt="" loading="lazy"/>}<span>▶ {l === 'ar' ? (showreel ? 'شاهد العرض' : 'شاهد الفيلم') : (showreel ? 'Watch showreel' : 'Watch film')}</span></button>{open && <dialog className="film-dialog" ref={dialog} onClose={close}><button className="button quiet" onClick={() => dialog.current?.close()}>{l === 'ar' ? 'إغلاق' : 'Close'} ×</button><Mux playbackId={id} streamType="on-demand" autoPlay defaultShowRemainingTime={false} defaultHiddenCaptions={false} accentColor="#D4572A" metadata={{ video_title: 'SMH One' }}/><div className="caption-links">{captionAr && <a href={captionAr}>العربية (VTT)</a>}{captionEn && <a href={captionEn}>English (VTT)</a>}</div></dialog>}</>; }
