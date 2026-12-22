import { CERTIFICATIONS, EDUCATION, PROFILE } from '../data/profile';
import { projectHref } from '../lib/projectRoute';

function Credentials() {
  return (
    <dl className="grid gap-x-10 gap-y-5 text-base leading-snug md:grid-cols-2 lg:grid-cols-1">
      <div>
        <dt className="text-muted">Studying</dt>
        <dd className="mt-1 font-semibold">{EDUCATION.degree}</dd>
        <dd className="mt-0.5">{EDUCATION.school}, {EDUCATION.expected}</dd>
        <dd className="mt-0.5">{EDUCATION.gpa} GPA</dd>
      </div>
      <div>
        <dt className="text-muted">Certified</dt>
        {CERTIFICATIONS.map((certification) => (
          <dd key={certification.name} className="mt-1 [&+dd]:mt-3">
            <span className="block font-semibold">{certification.name}</span>
            <span className="mt-0.5 block">
              {certification.detail}
              {certification.verifyUrl && (
                <>
                  {', '}
                  <a href={certification.verifyUrl} target="_blank" rel="noreferrer" className="text-link">verify on Credly</a>
                </>
              )}
            </span>
          </dd>
        ))}
      </div>
    </dl>
  );
}

export default function Intro() {
  const { name, availability, portrait, email, resumeUrl, linkedin, github } = PROFILE;
  const [firstName, ...rest] = name.split(' ');
  const external = { target: '_blank', rel: 'noreferrer' };
  return (
    <section aria-labelledby="intro-heading" className="page pb-14 pt-6 md:pb-16 md:pt-9">
      <h1
        id="intro-heading"
        className="text-[clamp(3.25rem,10.4vw,8.25rem)] font-black leading-[0.92] tracking-[-0.03em]"
      >
        {firstName} <span className="text-accent">{rest.join(' ')}</span>
      </h1>
      <div className="mt-7 grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-x-5 gap-y-9 md:mt-9 md:gap-x-12 md:grid-cols-[minmax(0,1fr)_15rem] lg:grid-cols-[minmax(0,1fr)_14rem_15.5rem]">
        <div className="col-span-2 max-w-[37rem] md:col-span-1">
          <p className="text-xl leading-normal md:text-[1.375rem]">
            I’m a cybersecurity student at the University of Washington. In summer 2026 I{' '}
            <a href="#experience" className="text-link">engineered detection rules at Velera</a>, and before that my capstone team built{' '}
            <a href={projectHref('compliance-copilot')} className="text-link">an agent workflow for Microsoft</a>. I also teach{' '}
            <a href={projectHref('security-plus-portal')} className="text-link">Security+ at ThinkCyber</a>, and I’ve{' '}
            <a href="#about" className="text-link">strung over 1,500 tennis rackets</a>.
          </p>
          <p className="mt-4">{availability}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 sm:gap-x-7">
            <a href={`mailto:${email}`} className="button-primary px-4 sm:px-6">Email me</a>
            <a href={resumeUrl} {...external} className="link">Resume</a>
            <a href={linkedin.href} {...external} className="link">LinkedIn</a>
            <a href={github.href} {...external} className="link">GitHub</a>
          </div>
        </div>
        <img
          src={portrait.src}
          alt={portrait.alt}
          width={portrait.width}
          height={portrait.height}
          fetchPriority="high"
          className="aspect-[4/5] w-full object-cover object-[50%_22%]"
        />
        <div className="md:col-span-2 lg:col-span-1">
          <Credentials />
        </div>
      </div>
    </section>
  );
}
