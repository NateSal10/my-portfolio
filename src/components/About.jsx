import { ABOUT_PARAGRAPHS, CERTIFICATIONS, EDUCATION } from '../data/profile';
import Section from './Section';

export default function About() {
  return (
    <Section id="about" title="About">
      <div className="max-w-[60ch] space-y-4">
        {ABOUT_PARAGRAPHS.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>
      <div className="mt-10 grid gap-8 border-t border-line pt-8 sm:grid-cols-2">
        <div>
          <h3 className="text-lg font-bold">Education</h3>
          <p className="mt-2 font-medium">{EDUCATION.degree}</p>
          <p className="text-muted">{EDUCATION.school}</p>
          <p className="text-muted">{EDUCATION.detail}</p>
        </div>
        <div>
          <h3 className="text-lg font-bold">Certifications</h3>
          <ul className="mt-2 space-y-4">
            {CERTIFICATIONS.map((certification) => (
              <li key={certification.name}>
                <span className="block font-medium">{certification.name}</span>
                <span className="block text-muted">{certification.detail}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
