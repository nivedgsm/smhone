import Image from 'next/image';
import { ArrowUpRight } from '../shared/ArrowUpRight';
import {defaultHeroPoster, href, label, launch, local, txt, type Lang, type Settings} from '../../lib/content';
import {type Item} from '../../lib/cms';
import {HeroLoop} from '../media/HeroLoop';
import {BrandFrame} from '../brand/BrandFrame';
import {Film} from '../media/Film';

export function HomeHero({l,s,home}:{l:Lang;s:Settings;home?:Item}) {
  const poster = s.heroPoster;
  const optimizePoster = poster.startsWith('/') || poster.startsWith('https://cdn.sanity.io/') || poster.startsWith('https://image.mux.com/');

  return <section className="hero">
    <div className="hero-background">
      {poster&&<Image src={poster} alt="" fill priority sizes="100vw"
        className={poster === defaultHeroPoster ? 'hero-poster hero-poster-studio' : 'hero-poster'}
        unoptimized={!optimizePoster}/>}
      {poster&&s.desktopVideo&&<HeroLoop poster={poster} desktop={s.desktopVideo} mobile={s.mobileVideo} l={l}/>}
    </div>
    <BrandFrame className="hero-frame"/>
    <div className="hero-content">
      <p className="eyebrow beam">{txt(l,'Media and entertainment · Al-Jubail, Saudi Arabia','الإعلام والترفيه · الجبيل، المملكة العربية السعودية')}</p>
      <h1>{local(home?.title,l)||<>{txt(l,'One frame.','إطار واحد.')}<br/>{txt(l,'Every story.','كل حكاية.')}</>}</h1>
      <p className="lede">{local(home?.summary,l)||txt(l,'Film, events, music and digital content, made by one team in Jubail for clients across the Kingdom.','الأفلام والفعاليات والموسيقى والمحتوى الرقمي، بفريق واحد في الجبيل لخدمة العملاء في أنحاء المملكة.')}</p>
      <div className="hero-actions">
        {s.showreel&&<Film id={s.showreel} l={l} showreel/>}
        <a className="button quiet" href={launch?'#contact':href(l,'contact/brief')}>{label(l,'brief')} <ArrowUpRight /></a>
      </div>
      <a className="scroll-cue" href="#services">{txt(l,'Explore','استكشف')} ↓</a>
    </div>
    <div className="hero-index">01 / SMH ONE</div>
  </section>;
}
