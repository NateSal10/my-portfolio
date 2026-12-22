import { useEffect, useRef } from 'react';
import { ArrowLeft } from 'lucide-react';
import ProjectFigure from './figures/ProjectFigure';
import ProjectMeta from './ProjectMeta';
import ScreenshotGallery from './case-study/ScreenshotGallery';
import ThemeToggle from './ThemeToggle';
import Watchlist from './Watchlist';

const prose = 'max-w-[52ch]';

function Part({ title, children }) {
  return (
    <section className="mt-12 md:mt-14">
      <h2 className="text-2xl font-semibold leading-tight tracking-[-0.015em]">{title}</h2>
      <div className="mt-3">{children}</div>
    </section>
  );
}

function Bullets({ items }) {
  return (
    <ul className={`${prose} list-disc space-y-1.5 pl-5`}>
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  );
}

function Details({ rows }) {
  return (
    <dl className="grid gap-x-10 gap-y-5 sm:grid-cols-[10rem_minmax(0,1fr)]">
      {rows.map((row) => (
        <div key={row.label} className="sm:contents">
          <dt className="font-medium">{row.label}</dt>
          <dd className={prose}>{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** One project's page. Every part after the summary is optional, so projects can differ. */
export default function ProjectCaseStudy({ project, onBack, onNext, nextProject, isDark, onToggleTheme }) {
  const heading = useRef(null);
  const story = useRef(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    heading.current?.focus({ preventScroll: true });
  }, [project.id]);

  return (
    <div>
      {/* A button, not a hash link: the address bar's hash names the open project. */}
      <button type="button" className="skip-link" onClick={() => story.current?.focus()}>Skip to the project story</button>
      <header className="sticky top-0 z-40 bg-paper">
        <nav aria-label="Case study" className="page flex h-16 items-center justify-between gap-3">
          <button type="button" className="link" onClick={onBack}>
            <ArrowLeft size={18} aria-hidden="true" /> All projects
          </button>
          <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
        </nav>
      </header>
      <main className="page pb-16 pt-6 md:pt-10">
        <h1 ref={heading} tabIndex={-1} className="max-w-[16ch] text-[2.25rem] font-semibold leading-[1.05] tracking-[-0.035em] outline-none md:text-[3.5rem]">
          {project.title}
        </h1>
        <ProjectMeta project={project} className="mt-4" />
        <p className="mt-4 max-w-[46ch] text-xl leading-normal md:text-[1.375rem]">{project.summary}</p>
        {project.liveUrl && (
          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="link mt-2">Try it live</a>
        )}
        <ProjectFigure project={project} className="mt-9" />
        <div ref={story} tabIndex={-1} className="outline-none">
          {project.problem && <Part title={project.problemTitle}><p className={prose}>{project.problem}</p></Part>}
          {project.solution && <Part title={project.solutionTitle}><p className={prose}>{project.solution}</p></Part>}
          {project.contribution && <Part title={project.contributionTitle}><p className={prose}>{project.contribution}</p></Part>}
          {project.screenshots?.length > 0 && <ScreenshotGallery screenshots={project.screenshots} />}
          {project.watchlist && <Part title="What it listens for"><Watchlist watchlist={project.watchlist} /></Part>}
          {project.techDetails?.length > 0 && <Part title={project.detailTitle}><Details rows={project.techDetails} /></Part>}
          {project.outcomes?.length > 0 && <Part title={project.outcomesTitle}><Bullets items={project.outcomes} /></Part>}
          {project.takeaways?.length > 0 && <Part title="What I learned"><Bullets items={project.takeaways} /></Part>}
          {project.tags?.length > 0 && <p className="mt-12 text-muted">Made with {project.tags.join(', ')}.</p>}
        </div>
        <footer className="mt-12 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3 border-t border-line pt-6">
          <p>
            <span className="text-muted">Next: </span>
            <button type="button" className="link text-xl" onClick={onNext}>{nextProject.title}</button>
          </p>
          <button type="button" className="link" onClick={onBack}>All projects</button>
        </footer>
      </main>
    </div>
  );
}
