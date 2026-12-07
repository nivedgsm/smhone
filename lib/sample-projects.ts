import type {Item} from './cms';
import type {Local} from './content';

const bilingual = (en:string,ar:string):Local => ({en,ar});

const concepts = [
  {
    slug:'motion-in-silence', sector:'brands', services:['commercials-tv','film-video'],
    title:bilingual('Motion in Silence','حركة في صمت'),
    summary:bilingual('A product-film concept for a pair of headphones.','تصوّر لفيلم منتج يقدّم سماعات رأس.'),
    alt:bilingual('A cinema camera framing headphones on a lit plinth.','كاميرا سينمائية تصوّر سماعات رأس على قاعدة مضاءة.'),
    challenge:bilingual('Communicate the feel of a sound-focused product through a still image. The composition needs to make the headphones the first thing the viewer sees.','نقل إحساس منتج صوتي عبر صورة ثابتة، بحيث تكون السماعات أول ما يلفت نظر المشاهد.'),
    approach:bilingual('Set the headphones on a simple plinth and shape the scene with a warm backlight. The camera and monitor in the foreground show how the product shot comes together.','وضع السماعات على قاعدة بسيطة وتشكيل المشهد بإضاءة خلفية دافئة. تُظهر الكاميرا والشاشة في المقدمة كيف تتكوّن لقطة المنتج.'),
    result:bilingual('The concept poster keeps the silhouette of the headphones distinct while revealing the lighting setup around it.','يُبرز ملصق التصوّر شكل السماعات ويكشف في الوقت نفسه تجهيزات الإضاءة المحيطة بها.'),
  },
  {
    slug:'frequency-of-the-night', sector:'culture', services:['concerts','events-live'],
    title:bilingual('Frequency of the Night','تردّد الليل'),
    summary:bilingual('A concert-coverage concept seen from the crowd.','تصوّر لتغطية حفل موسيقي من منظور الجمهور.'),
    alt:bilingual('A guitarist onstage under violet lights, with a crowd in the foreground.','عازف غيتار على المسرح تحت أضواء بنفسجية والجمهور في المقدمة.'),
    challenge:bilingual('Give the audience a sense of standing in the crowd while keeping the performer distinct in a busy scene.','نقل إحساس الوقوف بين الجمهور مع إبراز العازف وسط تفاصيل المشهد.'),
    approach:bilingual('Place the performer in silhouette against the stage lights and use the crowd along the lower edge to give the image a clear point of view.','إظهار العازف كظلّ أمام أضواء المسرح، ووضع الجمهور عند الحافة السفلية لتعزيز منظور المشهد.'),
    result:bilingual('The concept poster captures the energy of the stage from the audience’s point of view.','ينقل ملصق التصوّر طاقة المسرح من منظور الجمهور.'),
  },
  {
    slug:'beyond-the-horizon', sector:'brands', services:['film-video','photography'],
    title:bilingual('Beyond the Horizon','ما وراء الأفق'),
    summary:bilingual('A landscape-film concept built around scale and late light.','تصوّر لفيلم مناظر طبيعية يركّز على اتساع المشهد وضوء آخر النهار.'),
    alt:bilingual('A hiker on a rocky ridge overlooking mountains at sunset.','متنزّه على حافة صخرية يطلّ على جبال عند غروب الشمس.'),
    challenge:bilingual('Show the scale of the landscape without letting the person disappear into it.','إظهار اتساع المشهد الطبيعي مع إبقاء الشخص واضحاً في الصورة.'),
    approach:bilingual('Frame the hiker on the near ridge and let the distant mountain layers lead the eye toward the sun. Warm light separates the skyline from the darker foreground.','وضع المتنزّه على الحافة القريبة وترك طبقات الجبال البعيدة تقود النظر نحو الشمس. يفصل الضوء الدافئ خط الأفق عن المقدمة الداكنة.'),
    result:bilingual('The concept poster uses one figure to give the mountain panorama a sense of scale.','يستخدم ملصق التصوّر شخصاً واحداً لإبراز اتساع المشهد الجبلي.'),
  },
];

export const sampleProjects:Item[] = concepts.map(concept => ({
  ...concept,
  _id:`sample-${concept.slug}`,
  _type:'caseStudy',
  sampleProject:true,
  image:`/IMAGES/works/${concept.slug}.webp`,
}));

export function withSampleProjects(items:Item[]) {
  const published = new Set(items.filter(item=>item._type==='caseStudy').map(item=>item.slug));
  return [...items,...sampleProjects.filter(item=>!published.has(item.slug))];
}
