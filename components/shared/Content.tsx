import { type ReactNode } from 'react';
import { href, label, nav, txt, type Lang } from '../../lib/content';
import { BrandFrame } from '../brand/BrandFrame';
export function Section({ id, kicker, title, children, className = '' }: {
    id?: string;
    kicker?: string;
    title?: string;
    children: ReactNode;
    className?: string;
}) { return <section id={id} className={`section ${className}`}>{(kicker || title) && <div className="section-heading">{kicker && <p className="eyebrow beam">{kicker}</p>}{title && <h2>{title}</h2>}</div>}{children}</section>; }
export function Intro({ l, title, summary, kicker }: {
    l: Lang;
    title: string;
    summary?: string;
    kicker?: string;
}) { return <section className="section intro"><BrandFrame entrance="reveal"/><p className="eyebrow beam">{kicker || 'SMH ONE'}</p><h1>{title}</h1>{summary && <p className="lede">{summary}</p>}</section>; }
export function Breadcrumb({ l, parts }: {
    l: Lang;
    parts: {
        title: string;
        path?: string;
    }[];
}) { return <nav className="breadcrumb" aria-label={txt(l, 'Breadcrumb', 'مسار التنقل')}><a href={href(l)}>{label(l, 'home')}</a>{parts.map((x, i) => <span key={i}> / {x.path ? <a href={href(l, x.path)}>{x.title}</a> : <span aria-current="page">{x.title}</span>}</span>)}</nav>; }
export function Empty({ l, message }: {
    l: Lang;
    message: string;
}) { return <div className="empty"><p>{message}</p><a className="button quiet" href={href(l, 'contact')}>{label(l, 'contact')}</a></div>; }
export function Body({ text }: {
    text: string;
}) { return text ? <div className="prose">{text.split(/\n\s*\n/).map((p, i) => <p key={i}>{p}</p>)}</div> : null; }
