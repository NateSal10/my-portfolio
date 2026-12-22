import { PROFILE } from '../data/profile';
import ContactForm from './ContactForm';

export default function Contact() {
  const external = { target: '_blank', rel: 'noreferrer' };
  return (
    <section id="contact" aria-labelledby="contact-heading" className="page grid gap-x-16 gap-y-10 py-16 md:grid-cols-2 md:py-20">
      <div>
        <h2 id="contact-heading" className="section-title">Get in touch</h2>
        <p className="mt-6 max-w-[34ch]">Email is best. If you’d rather, use the form and I’ll reply to the address you leave.</p>
        <p className="mt-5">
          <a href={`mailto:${PROFILE.email}`} className="link break-all text-xl">{PROFILE.email}</a>
        </p>
        <p className="mt-1 flex flex-wrap gap-x-7">
          <a href={PROFILE.linkedin.href} {...external} className="link">LinkedIn</a>
          <a href={PROFILE.github.href} {...external} className="link">GitHub</a>
          <a href={PROFILE.resumeUrl} {...external} className="link">Resume</a>
        </p>
      </div>
      <ContactForm />
    </section>
  );
}
