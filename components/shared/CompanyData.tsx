import {href, local, txt, type Lang} from '../../lib/content';
import {type Item} from '../../lib/cms';
import {Section} from './Content';
import {Media} from './Media';
import {type ReactNode} from 'react';

export function DetailSection({l,items,title,empty}:{l:Lang;items:Item[];title:string;empty:string}) {
  return <Section title={title}><div className="cards">{items.map(item => <article className="company-panel" key={item._id}>
    {item.image&&<Media url={item.image} alt={local(item.alt,l)}/>}
    {!!item.issuer&&<p className="eyebrow muted">{item.issuer}</p>}
    <h3>{local(item.title,l)}</h3><p>{local(item.summary,l)||local(item.body,l)}</p>
    {item.number&&<p dir="ltr">{item.number}</p>}
    {item.file&&<a href={item.file} download>{txt(l,'Download PDF','تحميل PDF')} ↓</a>}
  </article>)}</div>{!items.length&&<p className="muted">{empty}</p>}</Section>;
}

export function DataTable({columns,rows,empty}:{columns:string[];rows:ReactNode[][];empty:string}) {
  return rows.length ? <div className="company-table-wrap"><table className="company-table"><thead><tr>{columns.map(name=><th key={name} scope="col">{name}</th>)}</tr></thead>
    <tbody>{rows.map((row,index)=><tr key={index}>{row.map((cell,i)=><td key={i}><span className="phone-cell-label" aria-hidden="true">{columns[i]}</span><div>{cell}</div></td>)}</tr>)}</tbody></table></div> : <p className="muted">{empty}</p>;
}
