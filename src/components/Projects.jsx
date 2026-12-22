import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { ORDERED_PROJECTS } from '../lib/projectOrder';
import ProjectMark from './ProjectMark';

const TAGS_SHOWN = 3;

function tagLine(tags = []) {
  const hidden = tags.length - TAGS_SHOWN;
  return `${tags.slice(0, TAGS_SHOWN).join(', ')}${hidden > 0 ? ` +${hidden}` : ''}`;
}

function ProjectCard({ project, onOpen }) {
  return (
    <li className="relative flex flex-col rounded-2xl border border-line bg-sheet p-4 transition-colors hover:border-accent">
      <div className="flex items-start gap-3">
        <ProjectMark project={project} />
        <div className="min-w-0">
          <h3 className="text-[1.0625rem] font-bold leading-snug">{project.title}</h3>
          <p className="text-sm text-muted">
            {project.period}
            {project.status === 'In Progress' && <span className="font-medium text-accent"> · In progress</span>}
          </p>
        </div>
      </div>
      <p className="mt-3 text-sm font-medium">
        {project.role}{project.sponsor && ` · Sponsored by ${project.sponsor}`}
      </p>
      <p className="mt-2 line-clamp-3 text-[0.9375rem] leading-normal text-muted">{project.summary}</p>
      <p className="mt-2 text-sm text-muted">{tagLine(project.tags)}</p>
      <div className="mt-auto flex items-center justify-between gap-3 pt-2">
        {!project.noPage && (
          // The ::after layer makes the whole card open the case study.
          <button
            type="button"
            id={`project-${project.id}`}
            className="link text-[0.9375rem] after:absolute after:inset-0 after:rounded-2xl"
            aria-label={`Read the case study: ${project.title}`}
            onClick={() => onOpen(project.id)}
          >
            Case study <ArrowRight size={17} aria-hidden="true" />
          </button>
        )}
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="link relative z-10 text-[0.9375rem]"
            aria-label={`Visit the live site: ${project.title}`}
          >
            Live site <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        )}
      </div>
    </li>
  );
}

export default function Projects({ onOpen }) {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="border-t border-line py-8">
      <h2 id="projects-heading" className="mb-4 text-2xl font-bold">Projects</h2>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {ORDERED_PROJECTS.map((project) => <ProjectCard key={project.id} project={project} onOpen={onOpen} />)}
      </ul>
    </section>
  );
}
