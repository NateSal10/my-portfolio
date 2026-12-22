import { EXPERIENCE } from '../data/portfolioData';
import Section from './Section';

function Role({ job }) {
  return (
    <li className="border-t border-line py-7 first:border-t-0 first:pt-0 last:pb-0">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6">
        <h3 className="text-lg font-bold leading-snug">{job.title}</h3>
        <p className="text-sm tabular-nums text-muted">{job.period}</p>
      </div>
      <p className="mt-1 text-muted">
        <span className="font-medium text-ink">{job.company}</span> · {[job.location, job.type].filter(Boolean).join(' · ')}
      </p>
      <ul className="mt-3 max-w-[62ch] list-disc space-y-2 pl-5">
        {job.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
      </ul>
    </li>
  );
}

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol>
        {EXPERIENCE.map((job) => <Role key={`${job.company}-${job.title}`} job={job} />)}
      </ol>
    </Section>
  );
}
