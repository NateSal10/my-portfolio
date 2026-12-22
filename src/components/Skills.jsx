import { SKILLS_DATA } from '../data/portfolioData';
import Section from './Section';

export default function Skills() {
  return (
    <Section id="skills" title="Skills and tools">
      <dl>
        {SKILLS_DATA.map((group) => (
          <div
            key={group.category}
            className="grid gap-x-8 gap-y-1 border-t border-line py-4 first:border-t-0 first:pt-0 sm:grid-cols-[13rem_minmax(0,1fr)]"
          >
            <dt className="font-bold">{group.category}</dt>
            <dd className="max-w-[62ch]">{group.items.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
