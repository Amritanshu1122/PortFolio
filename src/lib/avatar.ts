import mainImg from '../assets/avatar-main.webp';
import thinkImg from '../assets/avatar-think.webp';
import presentImg from '../assets/avatar-present.webp';
import pointImg from '../assets/avatar-point.webp';
import pointRightImg from '../assets/avatar-point-right.webp';
import byeImg from '../assets/avatar-bye.webp';
import thumbsupImg from '../assets/avatar-thumbsup.webp';
import armsImg from '../assets/avatar-arms.webp';
import laptopImg from '../assets/avatar-laptop.webp';

export const avatarPoses = {
  main: { src: mainImg, w: 455, h: 1000, alt: 'Illustrated avatar of Amritanshu Mishra waving hello, wearing glasses and a black hoodie with a violet AM monogram' },
  think: { src: thinkImg, w: 330, h: 1000, alt: 'Amritanshu avatar in a thinking pose with a hand on the chin' },
  present: { src: presentImg, w: 587, h: 1000, alt: 'Amritanshu avatar presenting with both arms open' },
  point: { src: pointImg, w: 569, h: 1000, alt: 'Amritanshu avatar pointing to the left' },
  pointRight: { src: pointRightImg, w: 549, h: 1000, alt: 'Amritanshu avatar pointing to the right' },
  bye: { src: byeImg, w: 476, h: 1000, alt: 'Amritanshu avatar waving goodbye' },
  thumbsup: { src: thumbsupImg, w: 418, h: 1000, alt: 'Amritanshu avatar giving a thumbs-up' },
  arms: { src: armsImg, w: 334, h: 1000, alt: 'Amritanshu avatar standing with arms folded' },
  laptop: { src: laptopImg, w: 682, h: 908, alt: 'Amritanshu avatar sitting with a laptop' },
} as const;

export type AvatarPose = keyof typeof avatarPoses;

export const avatarGuide: Record<string, { label: string; pose: AvatarPose; message: string }> = {
  top: { label: 'Hello', pose: 'main', message: "Hi, I'm Amritanshu's avatar. Welcome — scroll to explore the portfolio." },
  about: { label: 'About', pose: 'present', message: "I'm a final-year CSE student at CMR Technical Campus, Hyderabad. Let me introduce the story behind the data." },
  education: { label: 'Education', pose: 'think', message: 'B.Tech CSE at CMR Technical Campus, Hyderabad — final year, CGPA 7.6/10. Earlier schooling at Kendriya Vidyalaya Bolarum.' },
  skills: { label: 'Skills', pose: 'point', message: 'These are the tools I work with across analytics, machine learning and web. Pick a category or technology to see where it shows up.' },
  projects: { label: 'Projects', pose: 'present', message: 'Curious how these were built? Open a case study on any card for the overview and links.' },
  experience: { label: 'Experience', pose: 'thumbsup', message: 'Four internships across data analytics and AI — here is the timeline.' },
  research: { label: 'Research', pose: 'think', message: 'Two papers on cardiac arrhythmia detection: one published in IJVRA, one in progress for ICSCDS.' },
  certifications: { label: 'Certificates', pose: 'arms', message: 'Internships, courses, job simulations and an achievement — all open to view or download.' },
  contact: { label: 'Contact', pose: 'bye', message: "Have an opportunity? Send a message or reach out by email — I'd love to hear from you." },
};
