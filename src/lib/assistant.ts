import { profile, skills, projects, experience, papers, education, certificates, resume, roles } from '../config';

export type ChatLink = { label: string; href: string };
export type AssistantReply = { text: string; links?: ChatLink[] };

const shownProjects = projects.filter(p => p.show);

export const suggestedQuestions = [
  'What are your core skills?',
  'Tell me about your internships',
  'What projects have you built?',
  'What is your research about?',
  'What is your education?',
  'How can I contact you?',
];

const specificProjects: { keys: string[]; repo: string }[] = [
  { keys: ['cardiac', 'arrhythmia', 'ecg', 'heart'], repo: 'Cardiac-arrhythmia-detection' },
  { keys: ['cybernexus', 'cyber nexus', 'threat intelligence'], repo: 'Cybernexus' },
  { keys: ['second life', 'secondlife'], repo: 'Second-Life-Final' },
  { keys: ['construction', 'accident', 'osha', 'workplace safety'], repo: 'Construction-Site-Accident-Detection' },
  { keys: ['delivery', 'shipment', 'courier', 'first attempt'], repo: 'First-Attempt-Delivery-Date-Prediction' },
];

type Intent = { keys: string[]; reply: () => AssistantReply };

const intents: Intent[] = [
  {
    keys: ['hi', 'hello', 'hey', 'greetings', 'who are you', 'your name', 'introduce yourself', 'introduction'],
    reply: () => ({
      text: `I'm the portfolio assistant for ${profile.name} — a final-year B.Tech Computer Science and Engineering student at CMR Technical Campus, Hyderabad. Ask me about skills, projects, internships, research, education, resume or contact details.`,
      links: [{ label: 'View projects', href: '#projects' }],
    }),
  },
  {
    keys: ['resume', 'cv', 'download resume', 'view resume'],
    reply: () => ({
      text: 'The resume is hosted on Google Drive. You can view it in a new tab or download a copy.',
      links: [
        { label: 'View resume', href: resume.view },
        { label: 'Download resume', href: resume.download },
      ],
    }),
  },
  {
    keys: ['contact', 'email', 'mail', 'reach', 'hire', 'hiring', 'available', 'availability', 'opportunity', 'opportunities', 'connect', 'call', 'phone'],
    reply: () => ({
      text: `${profile.name} is based in ${profile.location} and is open to internships, full-time opportunities and professional collaborations in Data Analytics, Product Analytics and AI/ML.\nEmail: ${profile.email}\nLinkedIn: ${profile.linkedin}`,
      links: [
        { label: 'Email', href: `mailto:${profile.email}` },
        { label: 'LinkedIn', href: profile.linkedin },
      ],
    }),
  },
  {
    keys: ['research', 'paper', 'publication', 'published', 'ijvra', 'icscds', 'journal', 'conference'],
    reply: () => ({
      text: papers.map(p => `${p.title}\nStatus: ${p.status}\nVenue: ${p.venue}\n${p.text}`).join('\n\n'),
      links: papers.filter(p => p.link).map(p => ({ label: 'Published paper (PDF)', href: p.link })),
    }),
  },
  {
    keys: ['experience', 'internship', 'internships', 'intern', 'work experience', 'company', 'bluestock', 'infosys', 'codec', 'oasis', 'job'],
    reply: () => ({
      text: experience.map(([org, role, when]) => `${org} — ${role} (${when})`).join('\n'),
      links: [{ label: 'Experience timeline', href: '#experience' }],
    }),
  },
  {
    keys: ['education', 'college', 'university', 'degree', 'btech', 'b.tech', 'cgpa', 'school', 'college name', 'cmr', 'kendriya'],
    reply: () => ({
      text: `${education[0][0]} — ${education[0][1]}, ${education[0][2]}, CGPA ${education[0][3]}.\n${education[1][1]} and ${education[2][1]} — ${education[1][0]}.`,
    }),
  },
  {
    keys: ['skill', 'skills', 'tech stack', 'stack', 'tools', 'technology', 'technologies', 'proficient', 'know', 'expertise'],
    reply: () => ({
      text: skills.map(([category, items]) => `${category}: ${items.join(', ')}`).join('\n'),
      links: [{ label: 'Skill universe', href: '#skills' }],
    }),
  },
  {
    keys: ['certificate', 'certificates', 'certification', 'certifications', 'course', 'courses', 'simulation', 'simulations', 'achievement', 'achievements', 'award', 'forage'],
    reply: () => {
      const groups = Array.from(new Set(certificates.map(c => c[0])));
      const text = groups.map(group => `${group}: ${certificates.filter(c => c[0] === group).map(c => c[1]).join('; ')}`).join('\n');
      return { text: `${certificates.length} credentials in total.\n${text}`, links: [{ label: 'Certificates', href: '#certifications' }] };
    },
  },
  {
    keys: ['project', 'projects', 'portfolio', 'built', 'build', 'work samples', 'case study', 'case studies'],
    reply: () => ({
      text: shownProjects.map(p => `${p.title} — ${p.text}`).join('\n\n'),
      links: [{ label: 'Projects section', href: '#projects' }],
    }),
  },
  {
    keys: ['location', 'where', 'city', 'based', 'hyderabad'],
    reply: () => ({ text: `${profile.name} is based in ${profile.location}.` }),
  },
  {
    keys: ['about', 'background', 'summary', 'bio', 'focus', 'interested', 'interest', 'role', 'roles'],
    reply: () => ({
      text: `${profile.intro}\nFocus areas: ${roles.join(', ')}.`,
      links: [{ label: 'More about Amritanshu', href: '#about' }],
    }),
  },
  {
    keys: ['github', 'linkedin', 'social', 'profile link'],
    reply: () => ({
      text: `GitHub: ${profile.github}\nLinkedIn: ${profile.linkedin}`,
      links: [
        { label: 'GitHub', href: profile.github },
        { label: 'LinkedIn', href: profile.linkedin },
      ],
    }),
  },
  {
    keys: ['thanks', 'thank you', 'thank', 'bye', 'goodbye'],
    reply: () => ({ text: 'You are welcome. Feel free to reach out by email if you would like to talk about an opportunity.' }),
  },
];

function fallback(): AssistantReply {
  return {
    text: `I can answer questions about ${profile.name}'s skills, education, experience, projects, research, resume and contact details. Try one of the suggested questions.`,
    links: [{ label: 'Contact', href: '#contact' }],
  };
}

export function answerQuestion(raw: string): AssistantReply {
  const q = raw.toLowerCase().replace(/[^a-z0-9&+.\s-]/g, ' ').replace(/\s+/g, ' ').trim();
  if (!q) return fallback();
  const tokens = new Set(q.split(' '));
  const matches = (key: string) => (key.includes(' ') ? q.includes(key) : key.length >= 5 ? q.includes(key) : tokens.has(key));

  if (matches('resume') || matches('cv')) {
    return intents[1].reply();
  }

  const projectHit = specificProjects.find(p => p.keys.some(matches));
  if (projectHit) {
    const project = shownProjects.find(p => p.repo === projectHit.repo);
    if (project) {
      const links: ChatLink[] = [{ label: 'GitHub repository', href: project.code }];
      if (project.demo) links.push({ label: 'Live demo', href: project.demo });
      return {
        text: `${project.title}\nCategory: ${project.category}\n${project.text}\nTech: ${project.tech.join(', ')}`,
        links,
      };
    }
  }

  let best: { score: number; intent: Intent } | null = null;
  for (const intent of intents) {
    let score = 0;
    for (const key of intent.keys) {
      if (matches(key)) score += key.includes(' ') ? 3 : 1;
    }
    if (score > 0 && (!best || score > best.score)) best = { score, intent };
  }

  return best ? best.intent.reply() : fallback();
}
