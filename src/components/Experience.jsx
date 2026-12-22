import { EXPERIENCE } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="py-14 md:py-16">
      <div className="page">
        <h2 id="experience-heading" className="section-title">Experience</h2>
        <ol className="mt-10 space-y-11">
          {EXPERIENCE.map((job) => (
            <li key={`${job.company}-${job.title}`} className="grid gap-x-10 gap-y-2 md:grid-cols-[13rem_minmax(0,1fr)]">
              <p className="text-base leading-snug text-muted md:pt-1.5">
                <span className="block tabular-nums text-ink">{job.period}</span>
                {job.where}
              </p>
              <div>
                <h3 className="text-xl font-semibold leading-tight tracking-[-0.01em]">{job.company}</h3>
                <p className="mt-0.5 text-muted">{job.title}</p>
                <ul className="mt-3 max-w-[54ch] list-disc space-y-1.5 pl-5">
                  {job.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
