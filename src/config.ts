/**
 * Edit this file to update the portfolio content.
 * Everything on the page is driven from here.
 */

export const site = {
  url: 'https://menyting23.github.io',
  name: 'Menila Ting',
  initials: 'MT',
  tagline: 'Machine learning · Data engineering',
  headline: 'Machine Learning & Data Engineer',
  /** Hero statement. Wrap words in *asterisks* to set them in italic serif. */
  statement: 'Turning messy data into *decisions* businesses can *act on*.',
  subline:
    'MSc Business Analytics @ NUS · Open to AI/ML engineering, research & data engineering roles',
  bio: [
    'Menila Ting is a machine learning and data engineer who turns messy data into decisions businesses can act on. Whether working with network logs, image datasets, or production ML pipelines, she builds the systems and dashboards that make data useful.',
    'Over six years, she has shipped ML solutions at an AI startup and at Cisco, including an AI Ops chatbot and an ML model for security operations. She is currently pursuing an MSc in Business Analytics at NUS and is seeking roles in AI/ML engineering, research, and data engineering.',
  ],
  description:
    'Menila Ting: machine learning and data engineer. Projects, skills, and links to GitHub and LinkedIn.',
};

/** Leave a value as an empty string to hide that link. */
export const socials = {
  github: 'menyting23',
  gitlab: '', // e.g. 'your-gitlab-username'. Enables GitLab links and repo fetching.
  linkedin: 'https://www.linkedin.com/in/meny-ting/',
};

/** Stats strip under the hero. */
export const stats = [
  { value: '6+', label: 'Years in ML & data' },
  { value: '2', label: 'Industry teams · AI startup & Cisco' },
  { value: 'MSc', label: 'Business Analytics · NUS' },
];

/** "How I work" steps. */
export const process = [
  { title: 'Collect', text: 'Extract logs, images and records from the systems where they live.' },
  { title: 'Clean & label', text: 'Shape raw data and build labeling workflows that scale.' },
  { title: 'Model', text: 'Train, evaluate and iterate on ML and deep learning models.' },
  { title: 'Deploy', text: 'Ship models with CI/CD, infrastructure as code and the cloud.' },
  { title: 'Decide', text: 'Turn outputs into dashboards stakeholders can act on.' },
];

export interface SkillGroup {
  title: string;
  items: string[];
  tools?: string[];
}

export const skills: SkillGroup[] = [
  {
    title: 'Machine Learning & AI',
    items: [
      'Supervised & unsupervised learning',
      'Deep learning',
      'Computer vision',
      'Data augmentation',
      'Model training & evaluation',
      'AI Ops chatbot pipelines',
    ],
    tools: ['TensorFlow', 'PyTorch', 'Scikit-learn', 'OpenCV'],
  },
  {
    title: 'Data Engineering & Analytics',
    items: [
      'SQL',
      'Python (Pandas, Matplotlib, PyPlot, OpenPyXL)',
      'Splunk SPL',
      'Perl',
      'Log extraction & analysis',
      'Dashboarding & data visualization',
      'Data labeling workflows (Label Studio)',
    ],
  },
  {
    title: 'MLOps & Automation',
    items: [
      'CI/CD for ML model deployment',
      'GitLab CI',
      'pyATS',
      'Infrastructure as Code',
      'Network automation (ACI)',
      'AWS',
      'GCP',
    ],
  },
  {
    title: 'Business & Collaboration',
    items: [
      'Stakeholder management',
      'Customer workshops',
      'Translating business requirements into technical solutions',
      'Cross-functional project coordination',
      'Mentoring junior engineers',
    ],
  },
];

export const spokenLanguages = [
  { name: 'Thai', level: 'Native' },
  { name: 'English', level: 'Fluent' },
  { name: 'Chinese', level: 'Basic' },
];

/**
 * Projects shown first, in this order.
 * - `repo`: 'github:owner/name' or 'gitlab:group/name'. Live data (stars, language,
 *   updated date) is fetched at build time. Any field you set here overrides it.
 * - Omit `repo` for a project that isn't hosted on GitHub/GitLab.
 * - `image`: path under /public, e.g. '/projects/my-project.png'.
 */
export interface FeaturedProject {
  repo?: `github:${string}/${string}` | `gitlab:${string}/${string}`;
  title?: string;
  /** Short subtitle, e.g. 'Reading journal web app'. */
  kind?: string;
  description?: string;
  tags?: string[];
  demo?: string;
  url?: string;
  image?: string;
}

export const featured: FeaturedProject[] = [
  {
    repo: 'github:menyting23/reading-room',
    title: 'The Reading Room',
    kind: 'Reading journal web app',
    description:
      'A cozy reading journal: track books by status, rate and annotate them, and get recommendations ranked from your own shelf. Runs fully in the browser with export/import backups.',
    tags: ['JavaScript', 'HTML', 'CSS', 'Recommendations'],
    demo: 'https://menyting23.github.io/reading-room/',
    image: '/projects/reading-room.jpg',
  },
];

/** Also list other public repos automatically (newest first), after the featured ones. */
export const autoInclude = {
  enabled: true,
  limit: 6,
  exclude: ['menyting23.github.io'], // repo names to never show
  includeForks: false,
};
