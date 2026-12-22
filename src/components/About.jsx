import { ABOUT_PARAGRAPHS } from '../data/profile';
import Section from './Section';

export default function About() {
  return (
    <Section id="about" title="About">
      <div className="max-w-[60ch] space-y-4">
        {ABOUT_PARAGRAPHS.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>
    </Section>
  );
}
