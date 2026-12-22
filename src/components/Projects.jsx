import { ORDERED_PROJECTS } from '../lib/projectOrder';
import { projectHref } from '../lib/projectRoute';
import ProjectArt from './figures/ProjectArt';
import ProjectMeta from './ProjectMeta';

function ProjectTile({ project }) {
  return (
    <li className="group relative">
      <div className="aspect-video overflow-hidden rounded-sm bg-sheet" aria-hidden="true">
        <ProjectArt project={project} />
      </div>
      <div className="mt-4 flex items-center justify-between gap-4">
        <h3 className="text-xl font-semibold leading-tight tracking-[-0.01em]">
          {project.noPage ? project.title : (
            // The ::after layer makes the whole tile open the case study.
            <a
              id={`open-${project.id}`}
              href={projectHref(project.id)}
              className="underline-offset-4 decoration-1 after:absolute after:inset-0 group-hover:underline"
            >
              {project.title}
            </a>
          )}
        </h3>
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open the live site: ${project.title}`}
            className="text-link relative z-10 -my-3 shrink-0 py-3 text-base leading-none"
          >
            Live site
          </a>
        )}
      </div>
      <ProjectMeta project={project} className="mt-1 text-base" />
      <p className="mt-2 max-w-[48ch]">{project.blurb ?? project.summary}</p>
    </li>
  );
}

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="page pb-14 pt-6 md:pb-16">
      <h2 id="projects-heading" className="section-title">Projects</h2>
      <ul className="mt-7 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:gap-x-10 lg:gap-y-14">
        {ORDERED_PROJECTS.map((project) => <ProjectTile key={project.id} project={project} />)}
      </ul>
    </section>
  );
}
