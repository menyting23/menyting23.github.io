/**
 * Edit this file to update the portfolio content.
 * Everything on the page is driven from here.
 */

export const site = {
  url: 'https://menyting23.github.io',
  name: 'Menila Ting',
  initials: 'MT',
  headline: 'Machine Learning & Data Engineer',
  /** Hero statement. Wrap words in *asterisks* to set them in italic serif. */
  statement: 'Turning messy data into *decisions* businesses can *act on*.',
  bio: [
    "Hi, I'm Menila, a machine learning engineer and data practitioner currently pursuing an MSc in Business Analytics at NUS. Over six years, I've built and shipped ML systems at an AI startup and at Cisco, from CI/CD pipelines for model deployment to an AI Ops chatbot and an ML model for security operations. I also enjoy turning messy data, like network logs and image datasets, into dashboards and decisions that businesses can act on. I'm looking for AI/ML/Data engineering roles where I can connect solid engineering with real business impact.",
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
    repo: 'github:menyting23/job-tracker',
    title: 'Job Tracker',
    kind: 'Job search analytics & discovery',
    description:
      'Tracks job applications through the hiring pipeline and finds new openings every day. It pulls postings from 25 company job boards and LinkedIn alerts, scores them against my CV with embeddings and an LLM, and sends the best matches to Telegram, where I can log applications by replying. A dashboard shows response rates, the funnel, and which skills matched jobs ask for that my CV is missing.',
    tags: ['Python', 'FastAPI', 'PostgreSQL', 'LLM', 'Streamlit'],
    demo: 'https://job-tracker-dash.streamlit.app/',
    image: '/projects/job-tracker.jpg',
  },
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
  {
    repo: 'github:menyting23/cargo-fit',
    title: 'cargo-fit',
    kind: 'Truck load planner',
    description:
      'Plans how to load delivery trucks: pick a truck and a customer’s packages, and a greedy 3D bin-packing engine works out a stable loading plan (rotation limits, full base support, safety margins). The result is shown as an interactive 3D view. Originally built for a packaging company and later modernised.',
    tags: ['Python', 'Optimization', 'Dash / Plotly', 'Strapi', 'PostgreSQL'],
    demo: 'https://cargo-fit-demo.onrender.com/',
    image: '/projects/cargo-fit.jpg',
  },
];

/** Number of projects shown on the home page; all of them are on /projects. */
export const homeProjectCount = 6;

/** Also list other public repos automatically (newest first), after the featured ones. */
export const autoInclude = {
  enabled: true,
  limit: 50,
  exclude: ['menyting23.github.io'], // repo names to never show
  includeForks: false,
};
