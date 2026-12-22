import MicrosoftMark from './MicrosoftMark';

/** What kind of project it is and when, with the sponsor's mark if it has one. */
export default function ProjectMeta({ project, className = '' }) {
  return (
    <p className={`text-muted ${className}`}>
      {project.sponsor === 'Microsoft' && (
        <span className="mr-2.5 inline-block align-[-0.1em] [&>svg]:h-[1.05em] [&>svg]:w-[1.05em]"><MicrosoftMark /></span>
      )}
      {project.kind}, {project.period}
    </p>
  );
}
