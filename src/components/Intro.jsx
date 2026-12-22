import { PROFILE } from '../data/profile';
import Credentials from './Credentials';

export default function Intro() {
  const { name, identity, summary, availability, portrait, email, resumeUrl, linkedin, github } = PROFILE;
  const [firstName, ...rest] = name.split(' ');
  return (
    <section
      aria-labelledby="intro-heading"
      // Wide screens: text, portrait, then the credential cards, all in the first view.
      className="grid grid-cols-[minmax(0,1fr)_6.5rem] items-center gap-x-5 gap-y-4 py-6 md:grid-cols-[minmax(0,1fr)_18rem] md:gap-x-16 md:py-8 xl:grid-cols-[minmax(0,1fr)_15rem_18rem] xl:gap-x-8"
    >
      <div className="md:col-start-1 md:row-start-1 md:self-end">
        <h1 id="intro-heading" className="text-5xl font-black leading-[0.95] tracking-[-0.03em] md:text-7xl">
          {firstName}
          <span className="block text-accent">{rest.join(' ')}.</span>
        </h1>
        <p className="mt-4 font-medium md:text-xl">{identity}</p>
      </div>
      <img
        src={portrait.src}
        alt={portrait.alt}
        width={portrait.width}
        height={portrait.height}
        fetchPriority="high"
        className="h-36 w-[6.5rem] rounded-2xl border border-line object-cover object-top md:col-start-2 md:row-span-2 md:row-start-1 md:h-[20rem] md:w-72 xl:h-[22rem] xl:w-60"
      />
      <div className="col-span-2 max-w-[38rem] md:col-span-1 md:col-start-1 md:self-start">
        <p className="text-muted">{summary}</p>
        <p className="mt-2 font-medium">{availability}</p>
        <div className="mt-5 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
          <a href={`mailto:${email}`} className="button button-primary">Email me</a>
          <a href={resumeUrl} target="_blank" rel="noreferrer" className="button button-secondary">Resume</a>
          <a href={linkedin.href} target="_blank" rel="noreferrer" className="button button-secondary">LinkedIn</a>
          <a href={github.href} target="_blank" rel="noreferrer" className="button button-secondary">GitHub</a>
        </div>
      </div>
      <Credentials className="col-span-2 sm:grid-cols-2 xl:col-span-1 xl:col-start-3 xl:row-span-2 xl:row-start-1 xl:grid-cols-1 xl:self-center" />
    </section>
  );
}
