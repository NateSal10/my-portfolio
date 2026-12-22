import { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { CASE_STUDY_PRESENTATION } from '../data/caseStudyPresentation';
import ProjectCover from './case-study/Covers';
import { Context, Contribution, Features, Notes, Results, SystemFlow, TechnicalDetail } from './case-study/CaseSections';
import ScreenshotGallery from './case-study/ScreenshotGallery';
import ThemeToggle from './ThemeToggle';

/** The in-page links, limited to sections this project actually has. */
function pageLinks(project) {
  return [
    ['context', 'Context'],
    project.screenshots?.length && ['screens', 'Screens'],
    project.architecture && ['system', 'How it fits together'],
    project.techDetails?.length && ['detail', 'Technical detail'],
    ['results', 'Results'],
  ].filter(Boolean);
}

export default function ProjectCaseStudy({ project, onBack, onNext, nextProject, isDark, onToggleTheme }) {
  const heading = useRef(null);
  // A newly added project may not have presentation notes yet.
  const presentation = CASE_STUDY_PRESENTATION[project.id] ?? {};
  const meta = [presentation.category, project.status, project.period].filter(Boolean).join(' · ');
  const tags = project.tags?.join(', ');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    heading.current?.focus({ preventScroll: true });
  }, [project.id]);

  return (
    <div>
      <a href="#case-context" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50 focus:rounded focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">
        Skip to the project story
      </a>
      <header className="sticky top-0 z-40 border-b border-line bg-paper">
        <nav aria-label="Case study" className="page flex h-16 items-center justify-between gap-3">
          <button type="button" className="link" onClick={onBack}>
            <ArrowLeft size={18} aria-hidden="true" /> Back to portfolio
          </button>
          <div className="flex items-center gap-2">
            <a href="#case-results" className="link">Results</a>
            <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
          </div>
        </nav>
      </header>
      <main className="page">
        <div className="py-10 md:py-14">
          <h1 ref={heading} tabIndex={-1} className="max-w-[24ch] text-[2rem] font-bold leading-[1.15] tracking-[-0.02em] outline-none md:text-[2.5rem]">
            {project.title}
          </h1>
          <p className="mt-3 text-muted">{meta}</p>
          <p className="mt-4 max-w-[60ch] text-lg">{presentation.intro ?? project.summary}</p>
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="link mt-2">
              Visit the live project <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          )}
          <ProjectCover project={project} presentation={presentation} />
        </div>
        <div className="grid gap-8 border-t border-line py-10 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-12">
          <aside className="md:sticky md:top-24 md:self-start">
            <nav aria-label="On this page">
              <ul className="flex flex-wrap gap-x-5 md:block">
                {pageLinks(project).map(([id, label]) => (
                  <li key={id}><a href={`#case-${id}`} className="link text-[0.9375rem]">{label}</a></li>
                ))}
              </ul>
            </nav>
            <p className="mt-4 hidden text-sm text-muted md:block">{tags}</p>
          </aside>
          <div className="min-w-0">
            <Context project={project} />
            {project.screenshots?.length > 0 && <ScreenshotGallery screenshots={project.screenshots} />}
            {project.architecture && <SystemFlow architecture={project.architecture} />}
            {project.techDetails?.length > 0 && <TechnicalDetail details={project.techDetails} />}
            {project.featureCards && <Features features={project.featureCards} />}
            {(project.individualContributions || project.teamProcess) && (
              <Contribution individual={project.individualContributions} team={project.teamProcess} />
            )}
            <Results highlight={presentation.highlight} outcomes={project.outcomes} stats={project.stats} />
            {project.takeaways && <Notes id="takeaways" title="Takeaways" items={project.takeaways} />}
            {project.nextSteps && <Notes id="next-steps" title="Next steps" items={project.nextSteps} />}
            <p className="mt-8 text-sm text-muted md:hidden">{tags}</p>
          </div>
        </div>
        <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-line py-8">
          <button type="button" className="link" onClick={onBack}>
            <ArrowLeft size={18} aria-hidden="true" /> All projects
          </button>
          {nextProject && (
            <button type="button" className="link text-right" onClick={onNext}>
              Next: {nextProject.title} <ArrowRight size={18} aria-hidden="true" className="shrink-0" />
            </button>
          )}
        </footer>
      </main>
    </div>
  );
}
