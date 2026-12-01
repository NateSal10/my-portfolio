import { PROJECT_ORDER, PROJECTS } from '../data/portfolioData';

const rank = (project) => {
  const position = PROJECT_ORDER.indexOf(project.id);
  return position === -1 ? PROJECT_ORDER.length : position;
};

/** Every project, in the order the home page shows them. */
export const ORDERED_PROJECTS = PROJECTS.toSorted((a, b) => rank(a) - rank(b));

/** Projects with a case study, in the same order. */
export const CASE_STUDY_ORDER = ORDERED_PROJECTS.filter((project) => !project.noPage);
