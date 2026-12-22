import { CASE_STUDY_ORDER } from './projectOrder';

/** Case studies live at #<project-id>, e.g. #pentest, so Back and shared links work. */
export function projectIdFromHash() {
  const id = window.location.hash.slice(1);
  return CASE_STUDY_ORDER.some((project) => project.id === id) ? id : null;
}

export const projectHref = (id) => `#${id}`;
