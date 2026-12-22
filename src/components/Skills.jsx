import { SKILLS_DATA } from '../data/portfolioData';

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="page py-14 md:py-16">
      <h2 id="skills-heading" className="section-title">Skills and tools</h2>
      <dl className="mt-8 grid gap-x-12 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
        {SKILLS_DATA.map((group) => (
          <div key={group.category}>
            <dt className="font-semibold">{group.category}</dt>
            <dd className="mt-1">{group.items.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
