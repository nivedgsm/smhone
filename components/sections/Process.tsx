import { txt, type Lang } from '../../lib/content';
import { Section } from '../shared/Content';
const steps = [
  ['Brief','الموجز','Tell us the goal, the date and the budget range.','أخبرنا بالهدف والموعد ونطاق الميزانية.'],
  ['Proposal','العرض','We propose an idea, a plan, a team and a quote.','نقترح فكرة وخطة وفريقاً وعرض سعر.'],
  ['Pre-production','ما قبل الإنتاج','We prepare the script, permits, safety plan and schedule.','نجهّز النص والتصاريح وخطة السلامة والجدول الزمني.'],
  ['Production','الإنتاج','We shoot, record or run the event.','نتولى التصوير أو التسجيل أو تنفيذ الفعالية.'],
  ['Delivery','التسليم','We edit, review with you and deliver the final files in the agreed formats.','نحرّر العمل ونراجعه معك ونسلّم الملفات النهائية بالصيغ المتفق عليها.'],
];

export function Process({l}:{l:Lang}) {
  return <Section kicker={txt(l,'Our process','آلية العمل')} title={txt(l,'From brief to delivery in five steps','من الموجز إلى التسليم في خمس خطوات')}>
    <ol className="process" role="list">
      {steps.map(([en,ar,description,descriptionAr],index) => <li key={en}>
        <span className="process-step-number" aria-hidden="true">0{index+1}</span>
        <h3>{txt(l,en,ar)}</h3>
        <p>{txt(l,description,descriptionAr)}</p>
      </li>)}
    </ol>
  </Section>;
}
