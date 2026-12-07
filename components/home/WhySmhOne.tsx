import {services, txt, type Lang} from '../../lib/content';
import {Section} from '../shared/Content';

export function WhySmhOne({l}:{l:Lang}) {
  const figures = [
    [services.length,txt(l,'services, planned and delivered by one team','خدمات يخطط لها وينفذها فريق واحد')],
    [2,txt(l,'languages, each written by a native writer','لغتان، يكتب كلّاً منهما كاتب من أهلها')],
    [1,txt(l,'studio complex in Jubail Industrial City','مجمع استوديو في مدينة الجبيل الصناعية')],
    [1,txt(l,'working day to reply to every brief','يوم عمل للرد على كل طلب مشروع')],
  ] as const;
  return <Section kicker={txt(l,'In numbers','بالأرقام')} title={txt(l,'Why SMH One','لماذا SMH One')}>
    <div className="facts home-figures">{figures.map(([value,caption]) => <div key={caption}><strong>{value}</strong><p>{caption}</p></div>)}</div>
  </Section>;
}
