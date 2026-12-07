import {local, txt, type Lang} from '../../lib/content';
import {type Item} from '../../lib/cms';

export function ClientStrip({l,items}:{l:Lang;items:Item[]}) {
  const clients = items.flatMap(item => {
    const name = local(item.title,l);
    if (item._type !== 'client' || !item.featured || item.permission !== true || !name || !item.image || !/\.svg(?:[?#]|$)/i.test(item.image)) return [];
    return [{id:item._id, name, image:item.image}];
  }).slice(0,6);
  const emptySlots = process.env.NODE_ENV === 'development' ? 6 - clients.length : 0;
  if (!clients.length && !emptySlots) return null;

  return <section className="client-strip" aria-labelledby="client-strip-title">
    <h2 className="eyebrow muted" id="client-strip-title">{txt(l,'Trusted by teams in industry, government and culture','تحظى بثقة فرق العمل في الصناعة والحكومة والثقافة')}</h2>
    <ul className="client-strip-grid" role="list">
      {clients.map(client => <li key={client.id}><img src={client.image} alt={client.name} loading="lazy" decoding="async"/></li>)}
      {Array.from({length:emptySlots},(_,index) => (
        <li key={index} className="client-logo-placeholder" aria-hidden="true"><span/></li>
      ))}
    </ul>
  </section>;
}
