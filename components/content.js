// Shared copy. Each page's own sections live in its HTML file.
Site.navigation = [
  ['home', 'Home'],
  ['about', 'About Us'],
  [
    'team',
    'Team',
    [
      ['team-founder', 'About the Founder'],
      ['team-board', 'Board of Directors'],
      ['team-advisory', 'Advisory Board'],
    ],
  ],
  [
    'services',
    'Services',
    [
      ['alt', 'Alternative Investment'],
      ['domestic', 'Domestic Fund', 2],
      ['intl', 'International Fund', 2],
      ['gpc', 'Global Private Client'],
      ['bpa', 'Business & Promoter Advisory'],
    ],
  ],
  ['career', 'Career'],
  ['contact', 'Speak to an Expert'],
];
Site.offices = [
  {
    city: 'Mumbai',
    company: 'RIVERSOURCE CAPITAL MANAGEMENT PRIVATE LIMITED',
    address:
      'Office No – 404 – 05, Sentinel, Central Avenue, Hiranandani Gardens, Panchkutir Ganesh Nagar, Powai, Mumbai, Maharashtra 400076',
    // Google Maps listing used by "Get directions"
    map: 'Sentinel Building, 4WF7+92X, Hiranandani Gardens, Panchkutir Ganesh Nagar, Powai, Mumbai, Maharashtra 400076',
    phone: '+91 22 6574 2400',
    email: 'info@riversourcecap.com',
  },
  {
    city: 'GIFT CITY',
    company: 'RIVERSOURCE ASSET MANAGEMENT IFSC PRIVATE LIMITED',
    address:
      'Unit No FF 31 Pragya, Accelerator, Block -15, Gift City, Gandhi Nagar, Gandhinagar, Gujarat, India, 382355',
    phone: '+91-8655703916',
    email: 'infoifsc@riversourcecap.com',
  },
];
Site.people = {
  pvishnu: {
    photo: 'p-vishnu',
    name: 'Vishnu Prakash Rathore',
    role: 'Managing Director and CEO',
    group: 'board',
    intro:
      'Vishnu Prakash Rathore, Managing Director and CEO of Riversource Capital, brings over two decades of experience across global wealth management, alternative investments, fixed income, private credit, structured transactions and Indian real estate.',
  },
  psanghmitra: {
    photo: 'p-sanghmitra',
    name: 'Sanghmitra Chouhan',
    role: 'Executive Director',
    group: 'board',
  },
  pkanishk: { photo: 'p-kanishk', name: 'Kanishk Chauhan', role: 'Non-Executive Director', group: 'board' },
  pambreesh: { photo: 'p-ambreesh', name: 'Ambreesh Baliga', role: 'Advisory Board Member', group: 'advisory' },
  pmahendar: { photo: 'p-mahendar', name: 'Mahendar Parekh', role: 'Advisory Board Member', group: 'advisory' },
};
Site.roles = {
  jlegal: {
    title: 'AVP / DVP – Legal',
    meta: [
      ['Location', 'Mumbai, India'],
      ['Job type', 'Full-time'],
      ['Experience', '10–15 years'],
      ['Reports to', 'CEO'],
      ['Function', 'Legal'],
    ],
    apply: 'Email your CV with a short note on your most relevant transaction.',
  },
  jinvest: {
    title: 'Senior Manager / AVP – Investments',
    meta: [
      ['Location', 'Mumbai, India'],
      ['Job type', 'Full-time'],
      ['Experience', '8–10 years'],
      ['Reports to', 'CEO'],
      ['Function', 'Investments'],
    ],
    apply: 'Email your CV with a short note on your most relevant transaction.',
  },
  jaccounts: {
    title: 'Senior Analyst / Assistant Manager – Accounts',
    meta: [
      ['Location', 'Mumbai, India'],
      ['Job type', 'Full-time'],
      ['Experience', '3–5 years'],
      ['Reports to', 'CEO'],
      ['Function', 'Finance & Accounts'],
    ],
    apply: 'Email your CV with a short note on your relevant experience.',
  },
};
Site.applicationEmail = 'kanishk.chauhan@riversourcecap.com';
Site.companyIntro =
  'Riversource Capital is an asset manager operating a SEBI-registered Category II Alternative Investment Fund, also registered with IFSCA (GIFT City). We focus on undervalued opportunities and responsible, socially conscious real estate investing for institutional and high-net-worth investors.';
Site.principles = [
  [
    'ic-a',
    'Integrity First',
    'Trust is our foundation. We act with transparency, accountability, and ethical responsibility in every decision we make for our investors, partners, and the communities we serve.',
  ],
  [
    'ic-b',
    'Partnership Over Profit',
    'We invest in relationships, not just returns. Our success is measured not only by financial outcomes but by the strength of the partnerships we foster and the positive change we help create.',
  ],
  [
    'ic-c',
    'Data-Driven, Human-Centered',
    'While we leverage rigorous analysis and modern tools, we never forget that investment impacts people’s lives. We combine technical precision with real-world empathy.',
  ],
  [
    'ic-d',
    'Stewardship with Purpose',
    'Capital is a powerful tool. We see it as our responsibility to channel it toward businesses and ideas that not only generate returns but also contribute meaningfully to society and the environment.',
  ],
  [
    'ic-e',
    'Value Through Discipline',
    'We are patient investors who apply rigorous due diligence, proactive portfolio management, and capital discipline to create sustainable, long-term value across market cycles.',
  ],
  [
    'ic-f',
    'Precision in Structure, Purpose in Strategy',
    'We specialize in solving complexity from bespoke debt instruments to equity recapitalizations with tailored financial solutions that align risk, return, and real-world objectives.',
  ],
];
Site.principlesIntro = 'Six principles that guide every decision we make.';
Site.philosophy = {
  t: 'text',
  h: 'Philosophy',
  sub: 'Private Capital | Curated Opportunities | Long-Term Relationships',
  p: [
    'We seek to build enduring relationships with a select group of private clients and families, acting as a trusted investment partner across changing market cycles and evolving capital requirements.',
    'Riversource Capital Global Private Client combines proprietary access, institutional investment expertise and personalised engagement to create a distinctive private-capital experience.',
  ],
};
Site.funds = {
  domestic: {
    label: 'Domestic Fund',
    name: 'India Asset Growth Fund IV',
    values: ['₹1,000 crore', 'Six years', '12% p.a.', '24% p.a.'],
    status: 'Under Approval Process',
  },
  intl: {
    label: 'International Fund',
    name: 'India Realty Asset Fund (Feeder Fund)',
    values: ['$100 million', 'Eight years', '8% p.a.', '16% p.a.'],
    status: 'In Principal Approval / Final Approval is awaited',
  },
};
Site.fundFactsHeading = 'The fund, in seven essentials';
Site.fundLabels = ['Scheme Corpus', 'Scheme Term', 'Hurdle Rate', 'Target Return'];
Site.fundFocus = 'Real Estate & Structured Investments';
Site.strategy = 'Senior Secured / Asset-backed / Structured';
Site.fundApproach =
  'The Fund Scheme will pursue an asset-backed, transaction-oriented investment strategy, combining disciplined underwriting, bespoke structuring and active portfolio management to seek capital preservation, downside protection and value creation.';
