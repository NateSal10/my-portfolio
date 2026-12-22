import { useEffect, useRef, useState } from 'react';
import { projectIdFromHash } from '../lib/projectRoute';

/** Which case study is open, read from the address bar. */
export default function useProjectRoute() {
  const [openId, setOpenId] = useState(projectIdFromHash);
  const lastId = useRef(openId);
  const cameFromHome = useRef(false);

  useEffect(() => {
    const onHashChange = () => {
      const id = projectIdFromHash();
      if (id && !lastId.current) cameFromHome.current = true;
      if (!id && lastId.current) cameFromHome.current = false;
      const closedId = id ? null : lastId.current;
      lastId.current = id;
      setOpenId(id);
      if (!closedId) return;
      // Back on the home page: return the reader to the project they left. Two frames, so
      // this wins over the browser's own jump when the home address was #projects.
      requestAnimationFrame(() => requestAnimationFrame(() => {
        const link = document.getElementById(`open-${closedId}`);
        link?.scrollIntoView({ block: 'center', behavior: 'instant' });
        link?.focus({ preventScroll: true });
      }));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const close = () => {
    if (cameFromHome.current) window.history.back();
    else window.location.assign('#projects');
  };
  // Moving between case studies replaces the entry, so one Back still goes home.
  const replaceWith = (id) => window.location.replace(`#${id}`);

  return { openId, close, replaceWith };
}
