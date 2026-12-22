import { ORDERED_PROJECTS } from '../lib/projectOrder';
import { projectHref } from '../lib/projectRoute';
import ProjectArt from './figures/ProjectArt';
import ProjectMeta from './ProjectMeta';

function ProjectTile({ project, wide }) {
  return (
    <li className={`group relative flex flex-col ${wide ? 'sm:col-span-2 lg:col-span-4' : 'lg:col-span-2'}`}>
      <div className="h-56 overflow-hidden rounded-sm bg-sheet" aria-hidden="true">
        <ProjectArt project={project} />
      </div>
      <h3 className="mt-4 text-xl font-semibold leading-tight tracking-[-0.01em]">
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
      <ProjectMeta project={project} className="mt-1 text-base" />
      <p className={`mt-2 ${wide ? 'max-w-[53ch]' : ''}`}>{project.summary}</p>
      {project.liveUrl && (
        <p className="mt-1">
          <a href={project.liveUrl} target="_blank" rel="noreferrer" className="link relative z-10" aria-label={`Try ${project.title} live`}>
            Try it live
          </a>
        </p>
      )}
    </li>
  );
}

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="page pb-14 pt-6 md:pb-16">
      <h2 id="projects-heading" className="section-title">Projects</h2>
      <ul className="mt-7 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-6">
        {ORDERED_PROJECTS.map((project, index) => <ProjectTile key={project.id} project={project} wide={index === 0} />)}
      </ul>
    </section>
  );
}
