// All portfolio content lives here.
const gh = 'https://github.com/Amritanshu1122';
export const profile = {
  name: 'Amritanshu Mishra', title: 'Data Analytics | Product Analytics | AI & ML',
  intro: "I'm a final-year B.Tech Computer Science and Engineering student at CMR Technical Campus, Hyderabad. I enjoy working with data, solving real-world problems and understanding how technology can improve products and business decisions.",
  email: 'anshuamrit09@gmail.com', location: 'Hyderabad, India', github: gh,
  linkedin: 'https://www.linkedin.com/in/amritanshu-mishra-272681251/',
  resumeId: '1mWpYmkCuDBI1J60ZSdwqUcntBTIj9wGB',
};
export const resume = {
  view: `https://drive.google.com/file/d/${profile.resumeId}/view`,
  download: `https://drive.google.com/uc?export=download&id=${profile.resumeId}`,
};
export const roles = ['Data Analytics', 'Product Analytics', 'AI & ML'];
export const skills: [string, string[]][] = [
  ['Programming', ['Python', 'SQL', 'C']],
  ['Data Analytics', ['Excel', 'Power BI', 'Tableau', 'Pandas', 'NumPy', 'Exploratory Data Analysis', 'Data Visualization']],
  ['AI and Machine Learning', ['Scikit-learn', 'TensorFlow', 'Machine Learning', 'Deep Learning', 'Generative AI']],
  ['Web Development', ['HTML', 'CSS', 'JavaScript', 'React', 'TypeScript', 'Tailwind CSS']],
  ['Tools', ['Git', 'GitHub', 'VS Code', 'REST APIs']],
];
export type Project = {
  show: boolean; repo: string; code: string; title: string; category: string; text: string;
  tech: string[]; demo: string; filters: string[];
};
type ProjectSeed = Omit<Project, 'code'>;
const projectSeeds: ProjectSeed[] = [
  { show: true, repo: 'Cardiac-arrhythmia-detection', title: 'Cardiac Arrhythmia Detection', category: 'Healthcare AI and Deep Learning',
    text: 'Research-oriented subtype detection using interpretable deep learning and clinical feature attribution.', tech: ['Python', 'TensorFlow', 'Deep Learning'], demo: '', filters: ['AI & ML', 'Healthcare'] },
  { show: true, repo: 'Cybernexus', title: 'CyberNexus', category: 'Cybersecurity and Frontend Development',
    text: 'AI-powered threat intelligence platform built collaboratively. My focus: frontend development and UI improvements.', tech: ['React', 'Supabase', 'Recharts'], demo: 'https://cybernexus-seven.vercel.app/', filters: ['Web', 'Cybersecurity'] },
  { show: true, repo: 'Second-Life-Final', title: 'Second Life', category: 'Healthcare Web Application',
    text: 'A healthcare-focused web application.', tech: ['Next.js', 'React', 'TypeScript'], demo: '', filters: ['Web', 'Healthcare'] },
  { show: true, repo: 'Construction-Site-Accident-Detection', title: 'Construction Site Accident Detection', category: 'Machine Learning and Data Analytics',
    text: 'Python project exploring occupational accident analysis and workplace safety using OSHA data.', tech: ['Python', 'OSHA data'], demo: '', filters: ['AI & ML', 'Data Analytics'] },
  { show: true, // set false if you do not have permission to share this project
    repo: 'First-Attempt-Delivery-Date-Prediction', title: 'First Attempt Delivery Date Prediction', category: 'Data Analytics and Machine Learning',
    text: 'An end-to-end machine learning pipeline for predicting first delivery attempt dates using shipment characteristics, courier performance and historical tracking events. Includes data cleaning, exploratory data analysis, feature engineering, predictive modelling and model calibration.',
    tech: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Machine Learning'], demo: '', filters: ['AI & ML', 'Data Analytics'] },
];
export const projects: Project[] = projectSeeds.map(p => ({ ...p, code: `${gh}/${p.repo}` }));
export const projectFilters = ['All', 'AI & ML', 'Data Analytics', 'Web', 'Healthcare', 'Cybersecurity'];
export const experience = [
  ['Bluestock Fintech', 'Data Analyst Intern', 'May to Jul 2026'],
  ['Infosys Springboard', 'Internship 6.0: Interactive Cyber Threat Visualization Dashboard', 'Feb to Apr 2026'],
  ['Codec Technologies', 'Data Analytics Intern', 'Jan to Feb 2026'],
  ['Oasis Infobyte', 'Data Analytics Intern, Star Performer', 'Oct to Nov 2025'],
];
export const papers = [
  { title: 'Automated ECG Signal Analysis for Cardiac Arrhythmia Detection Using Hybrid Models', status: 'Published',
    venue: 'International Journal of Versatile Research and Analysis (IJVRA)',
    text: 'Research focused on automated electrocardiogram signal analysis and cardiac arrhythmia detection using hybrid machine learning models.',
    link: 'https://ijpub.org/ijvra/papers/IJVRA26A3263.pdf' },
  { title: 'Cardiac Arrhythmia Subtype Detection using Interpretable Deep Learning and Clinical Feature Attribution', status: 'Publication in Progress',
    venue: '2026 Fourth International Conference on Sustainable Computing and Data Communication Systems (ICSCDS)',
    text: 'Research focused on cardiac arrhythmia subtype detection using interpretable deep learning and clinical feature attribution, with an emphasis on model explainability and clinical insights.',
    link: '' },
];
export const education = [
  ['CMR Technical Campus, Hyderabad', 'B.Tech, Computer Science and Engineering', 'Final Year', '7.6/10'],
  ['Kendriya Vidyalaya Bolarum', 'Class XII', 'Higher Secondary Education', ''],
  ['Kendriya Vidyalaya Bolarum', 'Class X', 'Secondary Education', ''],
];
// category, title, issuer, Google Drive file id, is it an image
export const certificates: [string, string, string, string, boolean][] = [
  ['Internships', 'Data Analyst Internship', 'Bluestock Fintech', '1uRT_vFdbrt_NJT2ies5mZhPFqp8Wj5AL', true],
  ['Internships', 'Internship 6.0', 'Infosys Springboard', '18LaBmRjl4cxcMe01oI-L5XWLxIFuYwhL', false],
  ['Internships', 'Data Analytics Internship', 'Oasis Infobyte', '1DWe8jGdy2NEpk_FpmCUAlY5jLTqpB40Q', false],
  ['Internships', 'Data Analytics Internship', 'Codec Technologies', '1AyNaENDisCoSx1yW3-hUvVLcQLSu-fmv', false],
  ['Achievements', 'Star Performer Appreciation', 'Oasis Infobyte', '139svWRMhjCdFjqM7PqwJDsV6BO0WaS6H', false],
  ['Courses', 'Generative AI course by Google Cloud', 'L4G', '1CWlilm8yQtvKAEG3_ZnMnPBgs6rJ9MFp', false],
  ['Courses', 'Gen AI NASSCOM Course', 'SFJ Skill Development Program', '1IbPBeoGK0SIgOkgBLsvmjXb_gsx9Ph2i', true],
  ['Job Simulations', 'Data Analytics Job Simulation', 'Deloitte, via Forage', '16OjFtCSUH9am9hyZrwgXn0YhbWKzKV-9', false],
  ['Job Simulations', 'Solutions Architecture Job Simulation', 'Forage', '1qenbK72juZu6DDTl7Q9wibpvgor7IdBU', false],
  ['Job Simulations', 'Introduction to Data for Decision Makers', 'Forage', '1wZ6jPhfwcVAZauhHc_OKAo2lKvr6KqRP', false],
];
export const certificateFilters = ['All', 'Internships', 'Courses', 'Job Simulations', 'Achievements'];
export const stats = {
  projects: projects.filter(p => p.show).length,
  internships: experience.length,
  papers: papers.length,
  certificates: certificates.length,
};
export const navSections = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'research', label: 'Research' },
  { id: 'certifications', label: 'Certificates' },
  { id: 'contact', label: 'Contact' },
];
export const recruiterNavSections = [
  { id: 'about', label: 'Summary' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'projects', label: 'Projects' },
  { id: 'research', label: 'Research' },
  { id: 'contact', label: 'Contact' },
];
