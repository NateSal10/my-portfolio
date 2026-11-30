import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROJECT_TRACKS } from '../data/portfolioData';
import { projectsIn } from '../lib/projectOrder';
import ProjectFigure from './figures/ProjectFigure';
import MicrosoftMark from './MicrosoftMark';
import Section from './Section';
import Watchlist from './Watchlist';

function ProjectActions({ project, onOpen }) {
  return (
    <div className="mt-2 flex flex-wrap gap-x-7">
      {!project.noPage && (
        <button
          type="button"
          id={`project-${project.id}`}
          className="link"
          aria-label={`Read the case study: ${project.title}`}
          onClick={() => onOpen(project.id)}
        >
          Read the case study <ArrowRight size={17} aria-hidden="true" />
        </button>
      )}
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noreferrer"
          className="link"
          aria-label={`Visit the live site: ${project.title}`}
        >
          Live site <ArrowUpRight size={17} aria-hidden="true" />
        </a>
      )}
    </div>
  );
}

function ProjectEntry({ project, onOpen }) {
  return (
    <li className="border-t border-line py-8 first:border-t-0 first:pt-5 last:pb-0">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6">
        <h4 className="text-lg font-bold leading-snug">{project.title}</h4>
        <p className="text-sm tabular-nums text-muted">
          {project.period}{project.status === 'In Progress' && ' · In progress'}
        </p>
      </div>
      <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-muted">
        <span>{project.role}</span>
        {project.sponsor === 'Microsoft' && (
          <span className="inline-flex items-center gap-2 font-medium text-ink">
            <MicrosoftMark /> Sponsored by Microsoft
          </span>
        )}
      </p>
      <div className="mt-3 grid gap-x-10 gap-y-5 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start">
        <div className="min-w-0">
          <p className="max-w-[58ch]">{project.summary}</p>
          {project.watchlist && <Watchlist watchlist={project.watchlist} />}
          <p className="mt-4 max-w-[62ch] text-sm text-muted">{project.tags?.join(', ')}</p>
          <ProjectActions project={project} onOpen={onOpen} />
        </div>
        {project.figure && <ProjectFigure figure={project.figure} className="w-full max-w-[24rem] lg:max-w-none" />}
      </div>
    </li>
  );
}

export default function Projects({ onOpen }) {
  return (
    <Section id="projects" title="Projects">
      {PROJECT_TRACKS.map((track) => (
        <div key={track.id} className="mt-14 first:mt-0">
          <h3 className="border-b-2 border-ink pb-2 text-2xl font-bold">{track.title}</h3>
          <ul>
            {projectsIn(track).map((project) => (
              <ProjectEntry key={project.id} project={project} onOpen={onOpen} />
            ))}
          </ul>
        </div>
      ))}
    </Section>
  );
}
