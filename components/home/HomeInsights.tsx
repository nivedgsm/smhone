import {categoryNames, href, label, local, txt, type Lang} from '../../lib/content';
import { ArrowUpRight } from '../shared/ArrowUpRight';
import {type Item} from '../../lib/cms';
import {Section} from '../shared/Content';
import {Media} from '../shared/Media';

const sampleArticles = [
  {image:'industrial-cinematography.webp',category:{en:'Production',ar:'الإنتاج'},minutes:6,
    title:{en:'Capturing Industry Through a Cinematic Lens',ar:'تصوير الصناعة بعدسة سينمائية'},
    summary:{en:'How industrial environments can be transformed into compelling visual stories through cinematography.',ar:'كيف يحوّل التصوير السينمائي البيئات الصناعية إلى قصص بصرية جذّابة.'}},
  {image:'behind-the-event.webp',category:{en:'Events',ar:'الفعاليات'},minutes:4,
    title:{en:'Behind Every Extraordinary Event',ar:'خلف كل فعالية استثنائية'},
    summary:{en:'Exploring the creative planning, lighting, sound and production behind memorable live experiences.',ar:'نستكشف التخطيط الإبداعي والإضاءة والصوت والإنتاج وراء التجارب الحيّة التي تبقى في الذاكرة.'}},
  {image:'aerial-cinematography.webp',category:{en:'Cinematography',ar:'التصوير السينمائي'},minutes:5,
    title:{en:'Storytelling from a Different Perspective',ar:'سرد الحكايات من منظور مختلف'},
    summary:{en:'How aerial cinematography brings a new perspective to corporate and industrial storytelling.',ar:'كيف يمنح التصوير السينمائي الجوي سرد قصص الشركات والصناعة منظوراً جديداً.'}},
];

export function HomeInsights({l,articles}:{l:Lang;articles:Item[]}) {
  const readTime = (minutes:number) => txt(l,`${minutes} min read`,`مدة القراءة ${minutes} د`);
  const cards = articles.length ? articles.slice(0,3).map(article => {
    const date = article.date;
    const formattedDate = date && /^\d{4}-\d{2}-\d{2}$/.test(date) && !Number.isNaN(Date.parse(date))
      ? new Intl.DateTimeFormat(l==='ar'?'ar-SA-u-ca-gregory-nu-latn':'en-GB',{dateStyle:'medium',timeZone:'UTC'}).format(new Date(date)) : '';
    const words = local(article.body,l).trim().match(/\S+/g)?.length || 0;
    const category = article.category && (l==='ar'?categoryNames[article.category] || article.category:article.category);
    return {key:article._id,image:article.image,alt:local(article.alt,l),title:local(article.title,l),summary:local(article.summary,l),
      href:href(l,`insights/${article.slug}`),meta:[category,formattedDate,words?readTime(Math.ceil(words/200)):''].filter(Boolean).join(' · ')};
  }) : sampleArticles.map(article => ({key:article.image,image:`/IMAGES/insights/${article.image}`,alt:'',title:local(article.title,l),
    summary:local(article.summary,l),href:undefined,meta:[local(article.category,l),readTime(article.minutes)].join(' · ')}));
  return <Section className="home-insights">
    <div className="recent-productions-heading">
      <div className="section-heading">
        <p className="eyebrow beam">{txt(l,'Insights','رؤى')}</p>
        <h2>{label(l,'insights')}</h2>
      </div>
      <a href={href(l,'insights')}>{txt(l,'All articles','جميع المقالات')} <ArrowUpRight /></a>
    </div>
    <div className="cards">{cards.map(card => {
      const Tag = card.href ? 'a' : 'article';
      return <Tag className="home-insight-card" key={card.key} href={card.href}>
        <Media url={card.image} alt={card.alt} ratio="3/2"/>
        <div className="home-insight-copy">
          {card.meta&&<p className="eyebrow">{card.meta}</p>}
          <h3>{card.title}</h3>
          {card.summary&&<p>{card.summary}</p>}
        </div>
      </Tag>;
    })}</div>
  </Section>;
}
