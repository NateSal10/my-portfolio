import { EXPERIENCE } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="bg-wash py-16 md:py-20">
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
                <h3 className="text-2xl font-bold leading-tight">{job.company}</h3>
                <p className="mt-0.5 font-semibold">{job.title}</p>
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
