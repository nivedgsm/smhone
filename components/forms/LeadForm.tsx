'use client';
import { TurnstileChallenge } from './TurnstileChallenge';
import { useActionState, useEffect, useRef, useState } from 'react';
import { submitLead, type LeadState } from '../../lib/actions';
import { sectors, sectorNames, services, txt, href, type Lang } from '../../lib/content';
const initial: LeadState = {};
type Kind = 'contact' | 'brief' | 'booking' | 'talent' | 'job' | 'newsletter';
export function LeadForm({ l, kind = 'contact', service = '', sector = '', subject = '', source = 'contact', short = false, briefHref }: {
    l: Lang;
    kind?: Kind;
    service?: string;
    sector?: string;
    subject?: string;
    source?: string;
    short?: boolean;
    briefHref?: string;
}) {
    const ar = l === 'ar', t = (en: string, a: string) => txt(l, en, a);
    const [state, action, pending] = useActionState(submitLead, initial);
    const [step, setStep] = useState(0);
    const [enhanced, setEnhanced] = useState(false);
    const form = useRef<HTMLFormElement>(null);
    useEffect(() => setEnhanced(true), []);
    useEffect(() => { if (state.error) {
        setStep(0);
        setTimeout(() => form.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus(), 0);
    } }, [state]);
    const [message, setMessage] = useState('');
    const [draft, setDraft] = useState('');
    const [ready, setReady] = useState(false);
    const isBrief = kind === 'brief';
    const isTalent = kind === 'talent';
    const isNewsletter = kind === 'newsletter';
    const isJob = kind === 'job';
    const isBooking = kind === 'booking';
    const v = (n: string) => state.values?.[n] || '';
    const field = (name: string, title: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => <label className="field" key={name}><span>{title}{props.required && ' *'}</span><input name={name} defaultValue={v(name)} aria-invalid={!!state.fields?.[name]} {...props}/>{state.fields?.[name] && <small className="error">{state.fields[name]}</small>}</label>;
    const select = (name: string, title: string, options: {
        value: string;
        text: string;
    }[], required = false, def = '') => <label className="field"><span>{title}{required && ' *'}</span><select name={name} required={required} defaultValue={v(name) || def}><option value="">{t('Select', 'اختر')}</option>{options.map(o => <option key={o.value} value={o.value}>{o.text}</option>)}</select>{state.fields?.[name] && <small className="error">{state.fields[name]}</small>}</label>;
    const serviceOptions = [...services.map(s => ({ value: s[0], text: s[ar ? 2 : 1] })), { value: 'unsure', text: t('Not sure', 'غير متأكد') }];
    const sectorOptions = sectors.map(value => ({ value, text: sectorNames[value][ar ? 1 : 0] }));
    const budgets = ['25,000–50,000', '50,000–150,000', '150,000–500,000', '500,000+', 'unsure'].map(x => ({ value: x, text: x === 'unsure' ? t('Not sure yet', 'غير محدد بعد') : x + ' SAR' }));
    const stages = [t('Your project', 'مشروعك'), t('Details', 'التفاصيل'), t('Review and send', 'المراجعة والإرسال')];
    function next() { const group = form.current?.querySelector(`[data-stage="${step}"]`); const fields = Array.from(group?.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>('input,select,textarea') || []); for (const f of fields) {
        if (!f.checkValidity()) {
            f.reportValidity();
            return;
        }
    } if (step === 1) {
        const fd = new FormData(form.current!);
        const vals = ['service', 'purpose', 'audience', 'languages', 'city', 'date', 'budget', 'reference'].map((k, i) => `${[t('Service', 'الخدمة'), t('Purpose', 'الهدف'), t('Audience', 'الجمهور'), t('Languages', 'اللغات'), t('Location', 'المكان'), t('Date', 'التاريخ'), t('Budget', 'الميزانية'), t('Reference', 'المرجع')][i]}: ${k === 'service' ? (serviceOptions.find(s => s.value === fd.get(k))?.text || '') : String(fd.get(k) || '—')}`);
        const chosenSector = sectorOptions.find(option => option.value === fd.get('sector'));
        if (chosenSector) vals.splice(1, 0, t('Sector', 'القطاع') + ': ' + chosenSector.text);
        setDraft(vals.join('\n'));
        setReady(true);
    } setStep(x => Math.min(2, x + 1)); }
    if (state.success)
        return <div className="form-success" role="status"><p className="eyebrow">{t('Request received', 'تم استلام الطلب')}</p><h2>{t('Thank you.', 'شكراً لك.')}</h2><p>{t('Reference', 'الرقم المرجعي')}: <b dir="ltr">{state.reference}</b></p><p>{t('Our team will review your request.', 'سيراجع فريقنا طلبك.')}</p></div>;
    return <form ref={form} action={action} className="lead-form"><input type="hidden" name="lang" value={l}/><input type="hidden" name="kind" value={kind}/><input type="hidden" name="source" value={source}/><input type="hidden" name="subject" value={subject}/><div className="trap" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off"/></label></div>{state.error && <p role="alert" className="error form-alert">{state.error}</p>}{isBrief && enhanced && <div className="stepper">{stages.map((s, i) => <span key={s} className={step === i ? 'current' : ''} aria-current={step === i ? 'step' : undefined}>0{i + 1} {s}</span>)}</div>}
    {isBrief && <><div data-stage="0" hidden={enhanced && step !== 0 && !state.error} className="form-grid">{select('service', t('Which service?', 'ما الخدمة؟'), serviceOptions, true, service)}{select('sector', t('Sector', 'القطاع'), sectorOptions, false, sector)}{field('purpose', t('What is it for?', 'ما الهدف؟'), { required: true, maxLength: 200 })}{field('audience', t('Who will see it, and how many?', 'من الجمهور وكم عدده؟'), { required: true, maxLength: 200 })}</div><div data-stage="1" hidden={enhanced && step !== 1 && !state.error} className="form-grid">{field('city', t('Where?', 'أين؟'), { required: true, maxLength: 100 })}{field('date', t('When is it needed?', 'متى تحتاج إليه؟'), { type: 'month' })}{select('budget', t('Budget range (SAR)', 'الميزانية (ريال سعودي)'), budgets)}{field('languages', t('Which languages?', 'ما اللغات؟'), { required: true, maxLength: 100 })}</div></>}
    <div data-stage="2" hidden={isBrief && enhanced && step !== 2 && !state.error} className="form-grid">{isBrief && field('reference', t('Reference link', 'رابط مرجعي'), { type: 'url', dir: 'ltr', maxLength: 500 })}{isBrief && ready && <label className="field wide"><span>{t('Review your brief (editable)', 'راجع موجزك (قابل للتعديل)')}</span><textarea name="review" rows={9} value={draft} onChange={e => setDraft(e.target.value)} maxLength={3000}/></label>}{!isNewsletter && field('name', t('Full name', 'الاسم الكامل'), { required: true, minLength: 2, maxLength: 80, autoComplete: 'name' })}{!isTalent && !isJob && !isNewsletter && field('company', t('Company', 'الشركة'), { required: true, maxLength: 120, autoComplete: 'organization' })}{!isTalent && field('email', t('Email', 'البريد الإلكتروني'), { type: 'email', required: true, dir: 'ltr', autoComplete: 'email', maxLength: 150 })}{!isNewsletter && field('phone', t('Mobile (+966)', 'الجوال (+966)'), { type: 'tel', required: true, dir: 'ltr', autoComplete: 'tel', maxLength: 30 })}{isTalent && <>{field('skill', t('Skill or discipline', 'المهارة أو التخصص'), { required: true, maxLength: 120 })}{field('city', t('City', 'المدينة'), { required: true, maxLength: 100 })}{field('portfolio', t('Portfolio link', 'رابط الأعمال'), { type: 'url', dir: 'ltr', required: true, maxLength: 500 })}{field('showreel', t('Showreel link', 'رابط العرض'), { type: 'url', dir: 'ltr', maxLength: 500 })}{field('availability', t('Availability', 'التوفر'), { maxLength: 120 })}</>}{isJob && field('portfolio', t('CV or LinkedIn link', 'رابط السيرة الذاتية أو لينكدإن'), { type: 'url', dir: 'ltr', required: true, maxLength: 500 })}{!isBrief && !isTalent && !isJob && !isNewsletter && select('service', t('Service', 'الخدمة'), serviceOptions, true, service)}{isBooking && field('space', t('Preferred space', 'المساحة المطلوبة'), { maxLength: 100 })}{!short && !isBrief && !isTalent && !isJob && !isNewsletter && <>{field('role', t('Role', 'المنصب'), { maxLength: 100 })}{field('city', t('City', 'المدينة'), { maxLength: 100 })}{field('date', t('Project month', 'شهر المشروع'), { type: 'month' })}{select('budget', t('Budget range (SAR)', 'الميزانية (ريال سعودي)'), budgets)}{select('heard', t('How did you hear about us?', 'كيف تعرفت علينا؟'), ['Search', 'Social', 'Referral', 'Other'].map((x, i) => ({ value: x, text: t(x, ['بحث', 'التواصل الاجتماعي', 'توصية', 'أخرى'][i]) })))}</>}{!isBrief && !isNewsletter && <label className="field wide"><span>{t(isJob ? 'Note' : 'About the project', isJob ? 'ملاحظة' : 'عن المشروع')}{!isTalent && !isJob ? ' *' : ''}</span><textarea name="message" minLength={!isTalent && !isJob ? 20 : undefined} required={!isTalent && !isJob} maxLength={1000} rows={5} defaultValue={v('message')} onChange={e => setMessage(e.target.value)}/><small>{message.length}/1000</small>{state.fields?.message && <small className="error">{state.fields.message}</small>}</label>}
    <label className="check wide"><input type="checkbox" name="consent" required/> <span>{t('I agree to the use of my details to handle this request.', 'أوافق على استخدام بياناتي لمعالجة هذا الطلب.')} {!briefHref && <a href={href(l, 'legal/privacy')} target="_blank">{t('Privacy notice', 'إشعار الخصوصية')}</a>}</span></label>{!isNewsletter && <label className="check wide"><input type="checkbox" name="marketing"/> {briefHref ? t('Send me news and offers from SMH One by email or WhatsApp. Optional. You can stop at any time.', 'أرسلوا إليّ أخبار وعروض SMH One عبر البريد الإلكتروني أو واتساب. اختياري، ويمكنني الإلغاء في أي وقت.') : t('Send me news and offers (optional).', 'أرسلوا إليّ الأخبار والعروض (اختياري).')}</label>}{briefHref && <p className="wide contact-privacy-note">{t('We use your details to answer this enquiry.', 'نستخدم بياناتك للرد على هذا الطلب.')} <a href={href(l, 'legal/privacy')}>{t('Read the privacy notice.', 'اقرأ إشعار الخصوصية.')}</a></p>}<div className="wide"><TurnstileChallenge /><noscript><p>{t('Spam protection may require JavaScript. You can also contact us by email.', 'قد تتطلب الحماية من الرسائل المزعجة جافاسكربت. يمكنك التواصل عبر البريد الإلكتروني.')}</p></noscript></div></div>
    <div className={isBrief && enhanced && step < 2 && !state.error ? "form-buttons brief-step-actions" : "form-buttons"}>{isBrief && enhanced && step > 0 && <button type="button" className="button quiet" onClick={() => setStep(x => x - 1)}>{t('Back', 'السابق')}</button>}{isBrief && enhanced && step < 2 && !state.error ? <button type="button" className="button primary" onClick={next}>{t('Continue', 'متابعة')}</button> : <button className="button primary" disabled={pending}>{pending ? t('Sending…', 'جارٍ الإرسال…') : t(isNewsletter ? 'Subscribe' : isBooking ? 'Request a booking' : isTalent || isJob ? 'Apply' : 'Send brief', isNewsletter ? 'اشترك' : isBooking ? 'طلب حجز' : isTalent || isJob ? 'قدّم طلباً' : 'أرسل الطلب')}{briefHref && !pending && <span aria-hidden="true"> →</span>}</button>}{briefHref && <a className="contact-guided-brief" href={briefHref}><span aria-hidden="true">✦</span> {t('Or build the brief step by step', 'أو أعدّ نبذة المشروع خطوة بخطوة')}</a>}</div></form>;
}
