import { PROFILE } from '../data/profile';

export default function Intro() {
  const { name, identity, summary, availability, portrait, email, resumeUrl, linkedin, github } = PROFILE;
  return (
    <section
      aria-labelledby="intro-heading"
      className="grid grid-cols-[minmax(0,1fr)_5.5rem] items-start gap-x-4 gap-y-4 py-6 md:grid-cols-[minmax(0,1fr)_16rem] md:gap-x-16 md:gap-y-5 md:py-14"
    >
      <div className="self-center md:self-end">
        <h1 id="intro-heading" className="text-[2rem] font-bold leading-[1.1] tracking-[-0.02em] md:text-[2.75rem]">
          {name}
        </h1>
        <p className="mt-2 max-w-[34rem] text-muted md:mt-3 md:text-lg">{identity}</p>
      </div>
      <img
        src={portrait.src}
        alt={portrait.alt}
        width={portrait.width}
        height={portrait.height}
        fetchPriority="high"
        className="h-28 w-[5.5rem] rounded object-cover object-top md:row-span-2 md:h-80 md:w-64"
      />
      <div className="col-span-2 max-w-[36rem] md:col-span-1">
        <p>{summary}</p>
        <p className="mt-3 font-medium">{availability}</p>
        {/* Two even rows on phones: actions, then profiles. */}
        <div className="mt-5 grid grid-cols-2 gap-x-3 gap-y-1 sm:flex sm:flex-wrap sm:items-center sm:gap-x-5">
          <a href={`mailto:${email}`} className="button button-primary">Email me</a>
          <a href={resumeUrl} target="_blank" rel="noreferrer" className="button button-secondary">Resume</a>
          <a href={linkedin.href} target="_blank" rel="noreferrer" className="link justify-center">LinkedIn</a>
          <a href={github.href} target="_blank" rel="noreferrer" className="link justify-center">GitHub</a>
        </div>
      </div>
    </section>
  );
}
