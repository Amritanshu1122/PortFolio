import { Download, Eye, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { profile, resume } from '../config';
import avatarThumbsup from '../assets/avatar-thumbsup.webp';
import ContactForm from './ContactForm';
import { Reveal, SectionHeading } from './ui';

export default function Contact() {
  return (
    <section id="contact" data-section className="section-shell scroll-mt-24">
      <div className="container-pro">
        <SectionHeading
          kicker="Contact"
          title="Have an opportunity? Let's connect."
          intro="I'm open to internships, full-time opportunities and professional collaborations in Data Analytics, Product Analytics and AI/ML. Feel free to reach out to discuss opportunities, projects or ideas."
        />

        <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal className="h-full">
            <div className="glass flex h-full flex-col rounded-2xl p-5 sm:p-7">
              <div className="flex items-start gap-4">
                <img
                  src={avatarThumbsup}
                  alt="Amritanshu's avatar giving a thumbs-up"
                  width={418}
                  height={1000}
                  loading="lazy"
                  decoding="async"
                  className="h-24 w-auto shrink-0 object-contain drop-shadow-[0_12px_24px_rgb(139_92_246_/_0.3)] sm:h-28"
                />
                <div className="relative rounded-2xl rounded-tl-md border border-line bg-obsidian/60 px-4 py-3 text-sm leading-relaxed text-ink">
                  Have an opportunity or an idea worth discussing? Send a message — I&apos;d love to hear from you.
                </div>
              </div>

              <h3 className="mt-6 text-xl font-bold text-ink">{profile.name}</h3>
              <ul className="mt-4 space-y-3 text-sm">
                <li>
                  <a className="flex items-center gap-3 break-all text-ink transition hover:text-violet-soft" href={'mailto:' + profile.email}>
                    <Mail size={17} className="shrink-0 text-violet-soft" aria-hidden="true" />{profile.email}
                  </a>
                </li>
                <li className="flex items-center gap-3 text-soft">
                  <MapPin size={17} className="shrink-0 text-violet-soft" aria-hidden="true" />{profile.location}
                </li>
                <li>
                  <a className="flex items-center gap-3 text-ink transition hover:text-violet-soft" href={profile.github} target="_blank" rel="noopener noreferrer">
                    <Github size={17} className="shrink-0 text-violet-soft" aria-hidden="true" />GitHub
                  </a>
                </li>
                <li>
                  <a className="flex items-center gap-3 text-ink transition hover:text-violet-soft" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                    <Linkedin size={17} className="shrink-0 text-violet-soft" aria-hidden="true" />LinkedIn
                  </a>
                </li>
              </ul>

              <div className="mt-auto flex flex-wrap gap-3 pt-6">
                <a className="btn-primary" href={resume.download}>
                  <Download size={16} aria-hidden="true" />Download Resume
                </a>
                <a className="btn-outline" href={resume.view} target="_blank" rel="noopener noreferrer">
                  <Eye size={16} aria-hidden="true" />View Resume
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
