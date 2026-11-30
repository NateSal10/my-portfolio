import { PROJECTS, PROJECT_TRACKS } from '../data/portfolioData';

const FALLBACK_TRACK = 'software';

// A missing or misspelled track still lists the project, under software.
const trackOf = (project) =>
  PROJECT_TRACKS.some((track) => track.id === project.track) ? project.track : FALLBACK_TRACK;

/** A track's projects, with its lead projects first and the rest in data order. */
export function projectsIn({ id, leadWith = [] }) {
  const rank = (project) => {
    const position = leadWith.indexOf(project.id);
    return position === -1 ? leadWith.length : position;
  };
  return PROJECTS
    .filter((project) => trackOf(project) === id)
    .toSorted((a, b) => rank(a) - rank(b));
}

/** Projects with a case study, in the order the home page shows them. */
export const CASE_STUDY_ORDER = PROJECT_TRACKS.flatMap(projectsIn).filter((project) => !project.noPage);
