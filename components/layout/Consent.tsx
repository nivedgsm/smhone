'use client';
import { useEffect, useState } from 'react';
import type { Lang } from '../../lib/content';
const KEY = 'smh-consent-v1';
type Choice = {
    analytics: boolean;
    marketing: boolean;
};
function activate() { const id = process.env.NEXT_PUBLIC_GA4_ID; const clarity = process.env.NEXT_PUBLIC_CLARITY_ID; if (id && !document.getElementById('smh-ga')) {
    const w = window as unknown as {
        dataLayer: unknown[];
        gtag: (...a: unknown[]) => void;
    };
    w.dataLayer = w.dataLayer || [];
    w.gtag = function () { w.dataLayer.push(arguments); };
    w.gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
    w.gtag('js', new Date());
    w.gtag('config', id, { send_page_view: false });
    const e = document.createElement('script');
    e.id = 'smh-ga';
    e.async = true;
    e.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
    document.head.append(e);
} if (clarity && !document.getElementById('smh-clarity')) {
    const w = window as unknown as {
        clarity: ((...a: unknown[]) => void) & {
            q?: unknown[];
        };
    };
    w.clarity = Object.assign((...a: unknown[]) => { (w.clarity.q ??= []).push(a); }, { q: [] });
    const e = document.createElement('script');
    e.id = 'smh-clarity';
    e.async = true;
    e.src = `https://www.clarity.ms/tag/${encodeURIComponent(clarity)}`;
    document.head.append(e);
} }
export function CookieSettings({ l }: {
    l: Lang;
}) { return <button className="text-button" onClick={() => window.dispatchEvent(new Event('smh-cookie-settings'))}>{l === 'ar' ? 'إعدادات ملفات الارتباط' : 'Cookie settings'}</button>; }
export function Consent({ l }: {
    l: Lang;
}) {
    const ar = l === 'ar';
    const [open, setOpen] = useState(false), [settings, setSettings] = useState(false), [a, setA] = useState(false), [m, setM] = useState(false);
    useEffect(() => { try {
        const raw = localStorage.getItem(KEY);
        if (raw) {
            const c = JSON.parse(raw) as Choice;
            setA(c.analytics === true);
            setM(c.marketing === true);
            if (c.analytics === true)
                activate();
        }
        else
            setOpen(true);
    }
    catch {
        setOpen(true);
    } const f = () => { setOpen(true); setSettings(true); }; window.addEventListener('smh-cookie-settings', f); return () => window.removeEventListener('smh-cookie-settings', f); }, []);
    function save(c: Choice) { let was = false; try {
        was = JSON.parse(localStorage.getItem(KEY) || '{}').analytics === true;
        localStorage.setItem(KEY, JSON.stringify(c));
    }
    catch { } setA(c.analytics); setM(c.marketing); setOpen(false); setSettings(false); if (c.analytics)
        activate();
    else if (was)
        window.location.reload(); }
    return open ? <aside className="consent" aria-label={ar ? 'خيارات الخصوصية' : 'Privacy choices'}><div><strong>{ar ? 'خيارات الخصوصية' : 'Your privacy choices'}</strong><p>{ar ? 'نستخدم ملفات تعريف الارتباط الضرورية. التحليلات والتسويق اختيارية.' : 'Necessary cookies keep the site working. Analytics and marketing are optional.'} <a href={`/${l}/legal/cookies/`}>{ar ? 'التفاصيل' : 'Details'}</a></p>{settings && <div className="consent-options"><label><input type="checkbox" checked disabled/>{ar ? 'ضرورية' : 'Necessary'}</label><label><input type="checkbox" checked={a} onChange={e => setA(e.target.checked)}/>{ar ? 'التحليلات' : 'Analytics'}</label><label><input type="checkbox" checked={m} onChange={e => setM(e.target.checked)}/>{ar ? 'التسويق' : 'Marketing'}</label></div>}</div><div className="consent-actions"><button className="button quiet" onClick={() => save({ analytics: true, marketing: true })}>{ar ? 'قبول الكل' : 'Accept all'}</button><button className="button quiet" onClick={() => save({ analytics: false, marketing: false })}>{ar ? 'رفض الكل' : 'Reject all'}</button><button className="button quiet" onClick={() => settings ? save({ analytics: a, marketing: m }) : setSettings(true)}>{settings ? (ar ? 'حفظ الخيارات' : 'Save choices') : (ar ? 'الإعدادات' : 'Settings')}</button></div></aside> : null;
}
