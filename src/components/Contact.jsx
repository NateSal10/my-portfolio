import { PROFILE } from '../data/profile';
import ContactForm from './ContactForm';
import Section from './Section';

export default function Contact() {
  const links = [
    { label: 'Email', href: `mailto:${PROFILE.email}`, text: PROFILE.email },
    { label: 'LinkedIn', href: PROFILE.linkedin.href, text: PROFILE.linkedin.label, external: true },
    { label: 'GitHub', href: PROFILE.github.href, text: PROFILE.github.label, external: true },
  ];
  return (
    <Section id="contact" title="Contact">
      <p className="max-w-[60ch]">
        {PROFILE.availability} {PROFILE.contactInvitation}
      </p>
      <dl className="mt-5">
        {links.map((link) => (
          <div key={link.label} className="flex flex-wrap items-center gap-x-4 border-t border-line sm:gap-x-8">
            <dt className="w-20 font-bold">{link.label}</dt>
            <dd className="min-w-0 break-all">
              <a href={link.href} className="link" {...(link.external ? { target: '_blank', rel: 'noreferrer' } : {})}>
                {link.text}
              </a>
            </dd>
          </div>
        ))}
      </dl>
      <h3 className="mb-4 mt-10 text-lg font-bold">Send a message</h3>
      <ContactForm />
    </Section>
  );
}
