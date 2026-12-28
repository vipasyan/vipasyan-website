import { siteContent as c } from '../src/content/site.ts';

const missing = [];
if (!c.publicationApproved) missing.push('publicationApproved');
if (!c.name || c.name === 'Your Name') missing.push('approved name');
if (!c.role || c.role === 'Software developer') missing.push('confirmed role');
if (c.intro.startsWith('I build thoughtful software')) missing.push('approved introduction');
if (c.summary.startsWith('Available for conversations')) missing.push('approved availability statement');
if (c.about.startsWith('My academic background includes')) missing.push('approved about text');
if (!c.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c.email)) missing.push('professional email');
if (!c.form.id) missing.push('Formspree form ID');
if (!c.form.deliveryVerified) missing.push('real Formspree inbox delivery test');
if (!c.legal.operatorName) missing.push('legal operator name');
if (!c.legal.serviceAddress) missing.push('service address');
if (!c.legal.contactMethod) missing.push('additional rapid contact method or reviewed alternative');
if (!c.legal.businessDetails) missing.push('business identifiers or a reviewed not-applicable statement');
if (!c.legal.contactLegalBasis) missing.push('contact legal basis');
if (!c.legal.contactRetention) missing.push('contact retention');
if (!c.skills.length || c.skills.some((item) => item.detail.startsWith('Add confirmed'))) missing.push('verified skills');
if (!c.projects.length) missing.push('at least one approved project case study');
if (!c.education.project || !c.education.thesis || !c.education.research) missing.push('approved academic project, thesis and research descriptions');
if (missing.length) {
  console.error(`Deployment blocked. Complete the publication checklist:\n- ${missing.join('\n- ')}`);
  process.exitCode = 1;
}
