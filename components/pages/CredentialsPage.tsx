import {type LocalPage} from './company-page-types';
import { ArrowUpRight } from '../shared/ArrowUpRight';
import {href, label, local, txt} from '../../lib/content';
import {BrandFrame} from '../brand/BrandFrame';
import {Body, Section} from '../shared/Content';
import {DataTable, DetailSection} from '../shared/CompanyData';

export function CredentialsPage({l,s,items}:LocalPage) {
  const t = (en:string,ar:string) => txt(l,en,ar);
  const profile = l==='ar'?s.profileAr:s.profileEn;
  const rows = [
    [t('Legal name','الاسم القانوني'),'SMH One Media and Entertainment Company',true],
    [t('Legal name in Arabic','الاسم القانوني بالعربية'),'شركة SMH One للإعلام والترفيه',false],
    [t('Commercial registration','السجل التجاري'),s.cr,true],
    [t('VAT number','الرقم الضريبي'),s.vat,true],
    [t('National address','العنوان الوطني'),local(s.address,l),false],
    [t('Ownership','الملكية'),local(s.ownership,l),false],
  ] as const;
  const certificates = items.filter(item => item._type==='credential');
  return <>
    <div className="company-opening section">
      <BrandFrame size="small"/>
      <div><p className="eyebrow muted">{t('About','من نحن')} / {label(l,'credentials')}</p><h1>{label(l,'credentials')}</h1></div>
      <aside className="company-panel"><p className="eyebrow muted">{t('Company profile','ملف الشركة')}</p><h3>{t('Company profile (PDF)','ملف الشركة (PDF)')}</h3>
        {profile?<a className="button strong" href={profile} download>↓ {t('Download company profile','تحميل ملف الشركة')}</a>:<p className="muted">{t('The company profile is not available to download yet.','ملف الشركة غير متاح للتحميل حالياً.')}</p>}
      </aside>
    </div>
    <Section kicker={t('Legal entity','الكيان القانوني')}>
      <dl className="company-details">{rows.filter(([,value])=>value||(process.env.NODE_ENV === 'development')).map(([name,value,ltr])=><div key={name}><dt>{name}</dt><dd><bdi dir={ltr?'ltr':undefined}>{value||'—'}</bdi></dd></div>)}</dl>
    </Section>
    <Section kicker={t('Certificates','الشهادات')} title={t('Registrations and certificates','التسجيلات والشهادات')}>
      <DataTable columns={[t('Certificate','الشهادة'),t('Issued by','جهة الإصدار'),t('Number','الرقم'),t('Status','الحالة'),t('Copy','النسخة')]}
        rows={certificates.map(item=>[local(item.title,l),item.issuer,<bdi dir="ltr">{item.number}</bdi>,<span className="document-status">{t('Valid until','سارية حتى')} <bdi dir="ltr">{item.expiry}</bdi></span>,<a href={item.file} download aria-label={t('Download PDF','تحميل PDF')+' '+local(item.title,l)}>↓ PDF</a>])}
        empty={t('No certificates have been published yet.','لم تُنشر شهادات بعد.')}/>
    </Section>
    <DetailSection l={l} items={items.filter(item=>item._type==='vendorRegistration')} title={t('Vendor registrations','تسجيلات المورّدين')} empty={t('No vendor registrations have been published yet.','لم تُنشر تسجيلات للمورّدين بعد.')}/>
    <DetailSection l={l} items={items.filter(item=>item._type==='policyDocument')} title={t('Safety, insurance and quality','السلامة والتأمين والجودة')} empty={t('No policy documents have been published yet.','لم تُنشر وثائق السياسات بعد.')}/>
    <div className="company-teal"><Section kicker={t('Statement','بيان')} title={t('Local content and Saudization','المحتوى المحلي والسعودة')}><Body text={local(s.localContent,l)}/><a href={'mailto:'+(s.procurement||s.email)}>{t('Email procurement','راسل المشتريات')} <ArrowUpRight /></a></Section></div>
  </>;
}
