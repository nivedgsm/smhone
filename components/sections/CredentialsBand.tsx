import {href, label, local, txt, type Lang, type Settings} from '../../lib/content';

export function CredentialsBand({l,s}:{l:Lang;s:Settings}) {
  const profile = l==='ar'?s.profileAr:s.profileEn;
  const preview = process.env.NODE_ENV === 'development';
  const details = [
    {name:txt(l,'Commercial registration','السجل التجاري'),value:s.cr,ltr:true},
    {name:txt(l,'VAT number','الرقم الضريبي'),value:s.vat,ltr:true},
    {name:txt(l,'Chamber of Commerce','الغرفة التجارية'),value:local(s.chamberMembership,l)},
    {name:txt(l,'Media licences','التراخيص الإعلامية'),value:local(s.mediaLicences,l)},
  ].filter(detail => detail.value || preview);
  if (!details.length && !profile) return null;

  return <section className="credentials-band"><div className="wrap band-inner">
    <div>
      <p className="eyebrow credentials-kicker">{label(l,'credentials')}</p>
      <h2>{s.cr||preview?txt(l,'Registered and ready for your vendor list','مسجّلون وجاهزون للانضمام إلى قائمة مورّديكم'):txt(l,'Company registrations','تسجيلات الشركة')}</h2>
      <div className="credentials-actions">
        <a className="button strong" href={href(l,'credentials')}>{txt(l,'See all credentials','عرض جميع الاعتمادات')}</a>
        {profile?<a href={profile} download><span aria-hidden="true">↓</span> {txt(l,'Company profile (PDF)','ملف الشركة (PDF)')}</a>:preview&&<span className="credentials-profile-placeholder" aria-disabled="true"><span aria-hidden="true">↓</span> {txt(l,'Company profile (PDF)','ملف الشركة (PDF)')}</span>}
      </div>
    </div>
    {!!details.length&&<dl className="credentials-facts">{details.map(({name,value,ltr}) => <div key={name}>
      <dt>{name}</dt><dd><bdi dir={ltr?'ltr':undefined}>{value || '—'}</bdi></dd>
    </div>)}</dl>}
  </div></section>;
}
