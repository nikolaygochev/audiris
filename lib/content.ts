// ─────────────────────────────────────────────────────────────────────────────
// lib/content.ts
// All page copy lives here. No hardcoded strings in JSX (NFR-M01).
// ─────────────────────────────────────────────────────────────────────────────

export const site = {
  name: 'Audiris',
  tagline: 'Born in QA. Built for everything that comes after.',
  description:
    'Audiris is an IT and software consultancy delivering QA, Automation Testing, Software Development, and Outsourcing services — including testing for AI-powered features — to teams that care about quality.',
  email: 'hello@audiris.io',
  url: 'https://audiris.io',
  responseTime: 'We respond within 1 business day.',
}

// ── HOME ─────────────────────────────────────────────────────────────────────

export const hero = {
  headline: 'Born in QA.\nBuilt for everything that comes after.',
  subheadline:
    'We started as Quality Engineers. Today we deliver QA, Automation, Software Development, and Outsourcing — and we test the AI features your product now depends on with the same rigour as everything else.',
  primaryCta:  { label: 'Book a free consultation', href: '/contact' },
  secondaryCta: { label: 'See our services',        href: '/#services' },
}

export const socialProof = {
  label: 'Trusted by engineering teams at',
  partners: [
    { name: 'Naxt',   href: 'https://naxt.io/', logo: '/partners/naxt-mark.jpg', width: 36,  height: 36, showName: true },
    { name: 'SQA.bg', href: 'https://sqa.bg/',  logo: '/partners/sqa-bg.png',    width: 107, height: 35, showName: false },
  ],
  stats: [
    { value: '10+', label: 'Years of QA expertise' },
    { value: '30+', label: 'Projects delivered' },
    { value: '4',   label: 'Service lines' },
  ],
}

export const servicesOverview = {
  sectionTitle: 'What we do',
  sectionSubtitle:
    'From Quality Assurance to full-service software delivery, including the AI features teams are now adding to their products — everything we offer is built on a foundation of engineering rigour.',
}

export const whyAudiris = {
  sectionTitle: 'Why Audiris?',
  items: [
    {
      title: 'Quality-first DNA',
      description:
        'We started in QA. Every line of code we write or test carries that standard.',
    },
    {
      title: 'Automation-first',
      description:
        'We don\'t add automation later — we design for it from day one.',
    },
    {
      title: 'Transparent delivery',
      description:
        'Regular updates, clear metrics, no surprises. You always know where your project stands.',
    },
    {
      title: 'Ready for AI features',
      description:
        'We test AI the way we test everything: clear pass criteria, repeatable evaluations, and a human reviewing the results.',
    },
  ],
}

export const originStory = {
  headline: 'Where we started.\nWhere we\'re going.',
  body: 'Audiris began as a specialist QA consultancy — because we believed Quality shouldn\'t be an afterthought. As our clients\' needs grew, so did we. Today we design systems, build products, and scale engineering teams, all with the same quality-first mindset we started with.',
  cta: { label: 'Our story', href: '/about' },
}

export const homeCTA = {
  headline: 'Ready to build software you can ship with confidence?',
  subtext:  'Let\'s talk about your project. No obligation, just an honest conversation.',
  cta:      { label: 'Get in touch', href: '/contact' },
}

// ── ABOUT ────────────────────────────────────────────────────────────────────

export const companyStory = {
  whereWeStarted: {
    title: 'Where we started',
    body: 'Audiris was founded by Engineers who had spent years catching bugs that should never have existed. We believed that Quality wasn\'t a phase at the end of a project — it was a way of thinking from the very first line of code. So we built a consultancy around that belief.',
  },
  whereWeAreNow: {
    title: 'Where we are now',
    body: 'What began as specialist QA and Automation services has evolved into a full-service software consultancy. Our clients kept asking us to do more — and we kept saying yes — because our quality-first approach turns out to be the right foundation for everything: architecture decisions, delivery cadence, team structure, and beyond. More recently, clients have started asking us to test the AI features they\'re building into their products — and the same discipline applies: clear acceptance criteria, repeatable checks, and honest reporting.',
  },
  pullQuote:
    'Most software companies treat quality as a final step. We started there.',
}

export const missionStatement =
  'To help engineering teams ship software they\'re proud of — on time, on budget, with quality built in from the start.'

export const values = [
  {
    title: 'Quality without compromise',
    description:
      'Quality is not a phase — it\'s how we think from first line to last deploy. We hold every engagement to the same standard, regardless of timeline pressure.',
  },
  {
    title: 'Honest communication',
    description:
      'We say what we mean, report what we see, and never hide behind jargon. If something is at risk, you\'ll hear it from us before it becomes a problem.',
  },
  {
    title: 'Continuous improvement',
    description:
      'We test, learn, and improve — in our clients\' codebases and in our own processes. Standing still isn\'t an option when the industry keeps moving.',
  },
  {
    title: 'Partnership over service',
    description:
      'We\'re not a vendor. We\'re an extension of your team. We care about your outcomes, not just our deliverables.',
  },
]

export const teamSection = {
  title: 'The people behind Audiris',
  placeholder: 'Real team bios and photos coming soon.',
}

// ── CONTACT ──────────────────────────────────────────────────────────────────

export const contactPage = {
  title: 'Get in touch',
  subtitle:
    'Tell us about your project and we\'ll get back to you within 1 business day.',
  bookingTitle: 'Prefer to talk?',
  bookingSubtitle: 'Book a 30-minute discovery call — no sales pitch, just an honest conversation.',
  bookingFallback: 'Email us to schedule a call',
  formSuccess:
    'Thank you! We\'ll be in touch within 1 business day.',
  formError:
    'Something went wrong. Please email us directly at',
  serviceOptions: [
    { value: 'qa-testing',           label: 'QA & Testing' },
    { value: 'automation-testing',   label: 'Automation Testing' },
    { value: 'software-development', label: 'Software Development' },
    { value: 'outsourcing',          label: 'Outsourcing' },
    { value: 'ai-testing',           label: 'AI / LLM feature testing' },
    { value: 'not-sure',             label: 'Not sure yet' },
  ],
}

// ── PROBLEMS WE SOLVE ─────────────────────────────────────────────────────────────

export const problemsPage = {
  eyebrow: 'Problems we solve',
  title: 'Every case study starts with a problem.',
  subtitle: 'Tell us yours.',
  body: 'The best work we do begins with a frank description of what\'s going wrong or what you need to build. Share it with us, rough edges and all. We\'ll come back with honest questions and a clear view of how we\'d approach it.',
  primaryCta:   { label: 'Share your problem',     href: '/contact' },
  secondaryCta: { label: 'Book a discovery call',  href: '/contact#booking' },

  problems: {
    title: 'Sound familiar?',
    subtitle: 'Pick the one closest to your situation. We\'ll start the conversation from there.',
    items: [
      { problem: 'Every release breaks something in production.',             service: 'qa-testing' },
      { problem: 'Manual regression testing eats half of every sprint.',     service: 'automation-testing' },
      { problem: 'You have a product to build and not enough engineers to build it.', service: 'software-development' },
      { problem: 'You need to scale the team quickly without a long hiring cycle.',   service: 'outsourcing' },
      { problem: 'Your AI feature gives answers no one can verify.',          service: 'ai-testing' },
      { problem: 'Something isn\'t working and you\'re not sure where to start.',     service: 'not-sure' },
    ],
    linkLabel: 'Tell us about it',
  },

  nextSteps: {
    title: 'What happens when you reach out',
    steps: [
      { number: '1', title: 'You describe the problem', description: 'A few sentences is enough. No brief, no formal RFP.' },
      { number: '2', title: 'We reply within 1 business day', description: 'With follow-up questions from an engineer, not a sales script.' },
      { number: '3', title: 'We talk it through', description: 'A free 30-minute call and an honest view of what we\'d do, even if that means we\'re not the right fit.' },
    ],
  },

  closing: {
    headline: 'Your project could be our next case study.',
    subtext:  'Start with the problem. We\'ll take it from there.',
    cta:      { label: 'Share your problem', href: '/contact' },
  },
}

// ── PRIVACY POLICY ───────────────────────────────────────────────────────────

// Analytics, the cookie banner and the policy's analytics wording switch on together.
export const analyticsEnabled = Boolean(process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN)

export const privacyPolicy = {
  lastUpdated: '3 November 2026',
  intro:
    'Audiris ("we", "us", "our") is committed to protecting your personal data. This policy explains what we collect, why, and how you can exercise your rights.',
  sections: [
    {
      title: 'What data we collect',
      body: 'When you submit our contact form, we collect your full name, company name, email address, the service you\'re interested in, and any message you provide. We do not collect any other personal data through the website.',
    },
    {
      title: 'How we use your data',
      body: 'We use your contact form data solely to respond to your enquiry. We do not sell, rent, or share your data with third parties for marketing purposes.',
    },
    {
      title: 'Third-party processors',
      body: `This website is hosted by Vercel (vercel.com). Contact form submissions are sent via Resend (resend.com), our email delivery provider, and emails to ${site.email} are forwarded to our inbox by ImprovMX (improvmx.com).${analyticsEnabled ? ' If you consent to analytics, anonymised usage data is processed by Plausible Analytics (plausible.io).' : ''} These providers operate under appropriate data processing agreements.`,
    },
    {
      title: 'Cookies and analytics',
      body: analyticsEnabled
        ? 'We use a cookie consent banner to give you control over tracking. If you click "Accept", we load an analytics script that collects anonymised usage data (page views, referrer, browser). If you click "Decline", no analytics scripts are loaded and no cookies are set. You can change your preference at any time by clearing your browser\'s localStorage.'
        : 'This website does not use cookies, analytics, or any other tracking.',
    },
    {
      title: 'Your rights',
      body: `Under GDPR you have the right to access, correct, or delete your personal data. To exercise any of these rights, email us at ${site.email}. We will respond within 30 days.`,
    },
    {
      title: 'Data retention',
      body: 'Contact form submissions are retained in our email inbox for as long as required to respond to your enquiry and maintain a business record, and no longer than 2 years.',
    },
    {
      title: 'Contact',
      body: `For data protection enquiries, contact ${site.email}.`,
    },
  ],
}
