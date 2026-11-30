import { useState } from 'react';
import ProjectFigure from '../figures/ProjectFigure';
import Watchlist from '../Watchlist';

function WorkflowCover({ phases }) {
  const [active, setActive] = useState(0);
  return (
    <div>
      <div role="group" aria-label="Explore the compliance workflow" className="grid gap-2 sm:grid-cols-3">
        {phases.map((phase, index) => (
          <button
            key={phase.title}
            type="button"
            aria-pressed={active === index}
            onClick={() => setActive(index)}
            className="button button-secondary aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-accent-ink"
          >
            {index + 1}. {phase.title}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="mt-4 min-h-[3.5rem]">{phases[active].text}</p>
    </div>
  );
}

function Panel({ caption, children }) {
  return (
    <figure>
      <div className="rounded border border-line bg-wash p-4 sm:p-6">{children}</div>
      <figcaption className="mt-2 text-sm text-muted">{caption}</figcaption>
    </figure>
  );
}

/** What sits under the case study title: one view of the work. */
export default function ProjectCover({ project, presentation }) {
  const { cover, caption, coverImage } = presentation;

  switch (cover) {
    case 'figure': {
      const figure = coverImage ?? project.figure;
      if (!figure) return null;
      const width = figure.type === 'list' ? 'max-w-[36rem]' : '';
      return <ProjectFigure figure={{ ...figure, caption }} className={`mt-8 ${width}`} />;
    }
    case 'compliance':
      if (!presentation.phases?.length) return null;
      return <div className="mt-8"><Panel caption={caption}><WorkflowCover phases={presentation.phases} /></Panel></div>;
    case 'monitoring':
      if (!project.watchlist) return null;
      return (
        <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">
          <Panel caption={caption}><Watchlist watchlist={project.watchlist} className="" /></Panel>
          <ProjectFigure figure={project.figure} />
        </div>
      );
    default:
      return null;
  }
}
