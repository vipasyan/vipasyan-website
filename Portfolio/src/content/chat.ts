import { siteContent } from './site';
import { path } from '../lib/paths';

/** Local answers use only approved public content. No visitor message leaves the browser. */
export type ChatAnswer = { text: string; actionLabel: string; actionHref: string };

export const chatContent = {
  welcome: 'Hi! Ask me about my experience, projects, or freelance services. I’ll do my best to answer right away.',
  suggestions: [
    'What experience do you have?',
    'Which skills do you use?',
    'Can I see project examples?',
    'What freelance services do you offer?',
  ],
};

const c = siteContent;
const formAvailable = Boolean(c.form.id);
const contact = {
  actionLabel: formAvailable ? 'Open contact form' : 'Email Vipasyan',
  actionHref: formAvailable ? path('#contact') : `mailto:${c.email}`,
};

const missing: ChatAnswer = {
  text: formAvailable
    ? 'I do not have confirmed information about that yet. Please use the contact form to ask Vipasyan directly.'
    : `I do not have confirmed information about that yet. The contact form is not available yet; please email Vipasyan at ${c.email}.`,
  ...contact,
};

function includesAny(question: string, terms: string[]) {
  return terms.some((term) => question.includes(` ${term} `));
}

function sentence(text: string) {
  const clean = text.trim();
  return /[.!?]$/.test(clean) ? clean : `${clean}.`;
}

export function answerQuestion(rawQuestion: string): ChatAnswer {
  const question = ` ${rawQuestion.toLocaleLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim()} `;

  if (includesAny(question, ['contact', 'email', 'reach', 'message', 'enquiry', 'enquire', 'hire', 'apply'])) {
    return {
      text: formAvailable
        ? `You can contact ${c.name} through the form on this website. Choose Job opportunity or Freelance project so your enquiry has the right context.`
        : `The contact form is not available yet. You can email ${c.name} at ${c.email} about a role or project.`,
      ...contact,
    };
  }

  if (includesAny(question, ['project', 'projects', 'portfolio', 'case study', 'case studies', 'examples', 'demo'])) {
    if (!c.publicationApproved || c.projects.length === 0) return missing;
    const examples = c.projects.slice(0, 3).map((item) => `${item.title} (${item.status}): ${sentence(item.problem)} My contribution: ${sentence(item.role)}`).join(' ');
    return { text: `${examples} You can explore the full case studies on the site.`, actionLabel: 'Explore projects', actionHref: path('#work') };
  }

  if (includesAny(question, ['service', 'services', 'freelance', 'client', 'offer', 'offering'])) {
    if (!c.publicationApproved || c.services.length === 0) return missing;
    const services = c.services.slice(0, 4).map((item) => `${item.title}: ${sentence(item.description)}`).join(' ');
    return { text: services, actionLabel: 'Explore services', actionHref: path('#services') };
  }

  if (includesAny(question, ['experience', 'employment', 'career', 'work history', 'roles', 'background'])) {
    if (!c.publicationApproved || c.experience.length === 0) return missing;
    const roles = c.experience.slice(0, 3).map((item) => `${item.role} at ${item.organization} (${item.period}): ${sentence(item.description)}`).join(' ');
    return { text: roles, actionLabel: 'Explore experience', actionHref: path('#experience') };
  }

  if (includesAny(question, ['skill', 'skills', 'technology', 'technologies', 'stack', 'tools'])) {
    if (!c.publicationApproved || c.skills.length === 0) return missing;
    const skills = c.skills.slice(0, 4).map((item) => `${item.group}: ${item.items.join(', ')}.`).join(' ');
    return { text: skills, actionLabel: 'Explore skills', actionHref: path('#skills') };
  }

  if (includesAny(question, ['education', 'university', 'degree', 'master', 'masters', 'thesis', 'research', 'publication', 'publications'])) {
    if (!c.publicationApproved) return missing;
    const education = `${c.education.degree} at ${c.education.institution}${c.education.field ? ` in ${c.education.field}` : ''}.`;
    return { text: education, actionLabel: 'Explore education', actionHref: path('#education') };
  }

  if (includesAny(question, ['name', 'who are you', 'who is vipasyan'])) {
    return { text: `This is the website of ${c.name}.`, ...contact };
  }

  return missing;
}
