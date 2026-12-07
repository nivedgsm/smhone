export type Lang = 'ar' | 'en';
export type Local = {ar?:string;en?:string};
export const isLang=(v:string):v is Lang=>v==='ar'||v==='en';
export const txt=(lang:Lang,en:string,ar:string)=>lang==='ar'?ar:en;
export const local=(v:Local|undefined,lang:Lang)=>v?.[lang]||'';
export const href=(lang:Lang,path='')=>`/${lang}/${path.replace(/^\/+|\/+$/g,'')}${path?'/':''}`;
export const siteUrl=(process.env.SITE_URL||'https://smhone.com').replace(/\/$/,'');
export const launch=process.env.SITE_PHASE==='launch';
export const services=[
 ['film-video','Film and video','الأفلام والفيديو','Film production for organisations and brands.','إنتاج الأفلام للمؤسسات والعلامات التجارية.'],
 ['events-live','Events and live','الفعاليات والبث المباشر','Production for live events.','إنتاج الفعاليات والبث المباشر.'],
 ['concerts','Concerts','الحفلات الموسيقية','Concert production.','إنتاج الحفلات الموسيقية.'],
 ['commercials-tv','Commercials and TV','الإعلانات والتلفزيون','Commercial and television production.','إنتاج الإعلانات والمحتوى التلفزيوني.'],
 ['digital-social','Digital and social','المحتوى الرقمي والاجتماعي','Content for digital channels.','محتوى للقنوات الرقمية.'],
 ['music-audio','Music and audio','الموسيقى والصوت','Music and audio production.','إنتاج الموسيقى والصوت.'],
 ['photography','Photography','التصوير الفوتوغرافي','Professional photography.','التصوير الفوتوغرافي الاحترافي.'],
 ['publishing','Publishing','النشر','Publishing services.','خدمات النشر.']
] as const;
const serviceImages: Partial<Record<(typeof services)[number][0], string>> = {
  'film-video': 'film-and-video.webp',
  'events-live': 'events-and-live.webp',
  concerts: 'concerts.webp',
  'commercials-tv': 'commercials-and-tv.webp',
  'digital-social': 'digital-and-social.webp',
  'music-audio': 'music-and-audio.webp',
  photography: 'photography.webp',
  publishing: 'publishing.webp',
};
export function serviceImage(id: (typeof services)[number][0], cmsImage?: string) {
  const filename = serviceImages[id];
  return cmsImage || (filename ? `/IMAGES/services/${filename}` : undefined);
}
export const serviceName=(id:string,l:Lang)=>{const s=services.find(s=>s[0]===id);return s?s[l==='ar'?2:1]:id==='unsure'?txt(l,'Not sure','غير متأكد'):''};
export const nav=[['work','Work','الأعمال'],['services','Services','الخدمات'],['studio','Studio','الاستوديو'],['about','About','من نحن'],['insights','Insights','رؤى'],['contact','Contact','اتصل بنا']] as const;
export const labels:Record<string,[string,string]>={home:['Home','الرئيسية'],work:['Work','الأعمال'],services:['Services','الخدمات'],studio:['Studio','الاستوديو'],about:['About and team','من نحن والفريق'],credentials:['Credentials','الاعتمادات'],press:['Press and media kit','الصحافة والملف الإعلامي'],insights:['Behind the frame','خلف الإطار'],contact:['Contact','اتصل بنا'],brief:['Start a project','ابدأ مشروعاً'],talent:['Talent and crew','المواهب وفرق العمل'],careers:['Careers','الوظائف'],privacy:['Privacy','الخصوصية'],cookies:['Cookies','ملفات تعريف الارتباط'],terms:['Terms','الشروط'],accessibility:['Accessibility','إمكانية الوصول'],search:['Search','بحث']};
export const label=(l:Lang,k:string)=>labels[k]?.[l==='ar'?1:0]||k;
export const sectorNames:Record<string,[string,string]>={industrial:['Industrial','الصناعي'],government:['Government','الحكومي'],culture:['Culture','الثقافة'],brands:['Brands','العلامات التجارية']};
export const sectors=Object.keys(sectorNames);export const categories=['Production','Events','Industrial','Music','Studio'];
export const categoryNames:Record<string,string>={Production:'الإنتاج',Events:'الفعاليات',Industrial:'الصناعة',Music:'الموسيقى',Studio:'الاستوديو'};
export const norm=(v:string)=>v.toLowerCase().normalize('NFKD').replace(/[\u064B-\u065F\u0670]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').trim();
export const defaultHeroPoster = '/IMAGES/smh-one-hero-4k.webp';
export const contactDefaults={phone:process.env.PHONE_NUMBER||'',whatsapp:process.env.WHATSAPP_NUMBER||'966536822234',email:'info@smhone.com',address:{en:'Bldg. 8259, Al-Jubail Industrial City, Saudi Arabia',ar:'مبنى 8259، مدينة الجبيل الصناعية، المملكة العربية السعودية'},procurement:'',cr:'',vat:'',ownership:{} as Local,localContent:{} as Local,studioTourUrl:'',floorPlan:'',floorPlanImage:'',officeHours:{} as Local,chamberMembership:{} as Local,mediaLicences:{} as Local,profileEn:'',profileAr:'',logoEn:process.env.LOGO_EN||'',logoAr:process.env.LOGO_AR||'',logoBilingual:process.env.LOGO_BILINGUAL||'',shareImage:'',heroPoster:process.env.HERO_POSTER||defaultHeroPoster,desktopVideo:process.env.HERO_DESKTOP_VIDEO||'',mobileVideo:process.env.HERO_MOBILE_VIDEO||'',showreel:process.env.SHOWREEL_PLAYBACK_ID||''};
export type Settings=typeof contactDefaults;
export const wa=(l:Lang,s:Settings,page:string)=>{const n=s.whatsapp.replace(/\D/g,'');return n.length>=8?`https://wa.me/${n}?text=${encodeURIComponent(txt(l,`Hello SMH One. I am enquiring about ${page}.`,`مرحباً SMH One. أود الاستفسار عن ${page}.`))}`:''};
