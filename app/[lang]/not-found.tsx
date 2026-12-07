import {BrandFrame} from '../../components/brand/BrandFrame';
import {Closing} from '../../components/layout/Closing';
import {Header} from '../../components/layout/Header';

import {getSettings} from '../../lib/cms';
import {href,launch,txt,type Lang,type Settings} from '../../lib/content';

function ErrorPage({l,s}:{l:Lang;s:Settings}) {
  const t=(en:string,ar:string)=>txt(l,en,ar);
  return <div className={`theme dark error-locale-${l}`} lang={l}>
    <Header l={l} s={s} path="404"/>
    <main className="errorpage">
      <div className="errorpage-inner">
        <BrandFrame theme="dark" entrance="reveal"/>
        <p className="eyebrow muted">{t('Error 404','خطأ 404')}</p>
        <h1>{t('This frame is empty.','هذا الإطار فارغ.')}</h1>
        <p className="muted">{t('The page has moved or never existed. Try one of these.','ربما نُقلت الصفحة أو لم تكن موجودة. جرّب أحد الخيارات التالية.')}</p>
        <div className="errorpage-actions">
          {!launch&&<form action={href(l,'search')} role="search">
            <input name="q" type="search" required maxLength={150} aria-label={t('Search the site','ابحث في الموقع')} placeholder={t('Search the site','ابحث في الموقع')}/>
            <button className="button quiet" aria-label={t('Search','بحث')}>⌕</button>
          </form>}
          <a className="button strong" href={launch?`${href(l)}#work`:href(l,'work')}>{t('See our work','شاهد أعمالنا')}</a>
          <a className="button quiet" href={href(l)}>{t('Go home','الصفحة الرئيسية')}</a>
          <a className="button quiet" href={launch?`${href(l)}#contact`:href(l,'contact')}>{t('Contact','اتصل بنا')}</a>
        </div>
      </div>
    </main>
    <Closing l={l} s={s} path="404"/>
  </div>;
}

export default async function NotFound() {
  const settings = await getSettings();
  return <><ErrorPage l="en" s={settings}/><ErrorPage l="ar" s={settings}/></>;
}
