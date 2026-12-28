/**
 * PUBLIC CONTENT CONTROL PANEL
 * Replace only with information you approve for publication. Empty values hide
 * optional links and sections. Do not put credentials or private documents here.
 */
type Experience = { organization: string; role: string; period: string; description: string; outcomes: string[] };
type Project = { title: string; problem: string; role: string; technologies: string; implementation: string; outcome: string; url?: string };
type Publication = { title: string; authors: string; date: string; url: string };
type Product = { title: string; status: string; description: string; url?: string };

export const siteContent = {
  publicationApproved: false, // TODO: set true only after all content, legal details and form delivery are reviewed
  name: 'Your Name', // TODO: approved public name
  role: 'Software developer', // TODO: confirm your preferred professional title
  location: '', // Optional public location; leave empty if private
  intro: 'I build thoughtful software and help turn technical ideas into useful products.', // TODO: replace with your approved positioning
  summary: 'Available for conversations about software roles and selected development projects.', // TODO: confirm availability and wording
  email: '', // TODO: approved professional contact email
  cvUrl: '', // TODO: path to an approved CV, e.g. /cv.pdf; no CV is bundled
  links: {
    github: '', // TODO: approved public URL
    linkedin: '', // TODO: approved public URL
    youtube: '', // TODO: approved public URL
  },
  about: 'My academic background includes master’s studies at Paderborn University. This overview will be updated with verified background, technical interests and the work I can discuss publicly.', // TODO: confirm wording
  skills: [
    { group: 'Engineering', detail: 'Add confirmed languages, frameworks and examples of their use.' },
    { group: 'Product delivery', detail: 'Add confirmed methods, collaboration experience and outcomes.' },
    { group: 'Research', detail: 'Add confirmed research methods, tools and topics.' },
  ], // TODO: replace all three editorial placeholders with verified capabilities
  experience: [] as Experience[], // TODO: only approved public work
  projects: [] as Project[], // TODO: public links only
  education: {
    institution: 'Paderborn University',
    degree: 'Master’s studies',
    field: '', // TODO: exact programme
    period: '', // TODO: dates if approved
    project: '', // TODO: approved master's project title and description
    thesis: '', // TODO: approved thesis title and description
    research: '', // TODO: approved research work
  },
  publications: [] as Publication[], // TODO: verified papers only
  products: [] as Product[], // TODO: approved apps only; mark stage accurately
  form: {
    id: '', // TODO: public Formspree form ID (not a password or API secret)
    deliveryVerified: false, // TODO: set true only after a real test reaches the configured inbox
  },
  legal: {
    operatorName: '', // TODO: full legal name for Impressum
    serviceAddress: '', // TODO: legally suitable address, reviewed before publication
    contactMethod: '', // TODO: additional rapid contact method if required
    businessDetails: '', // TODO: register, VAT ID, supervisory details if applicable
    contactLegalBasis: '', // TODO: GDPR legal basis for handling enquiries after review
    contactRetention: '', // TODO: accurate retention period or criteria after review
  },
} as const;
