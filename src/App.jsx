import { useEffect, useState } from 'react';
import About from './components/About';
import Contact from './components/Contact';
import Experience from './components/Experience';
import Intro from './components/Intro';
import ProjectCaseStudy from './components/ProjectCaseStudy';
import Projects from './components/Projects';
import SiteHeader from './components/SiteHeader';
import Skills from './components/Skills';
import { PROFILE } from './data/profile';
import useTheme from './hooks/useTheme';
import { CASE_STUDY_ORDER } from './lib/projectOrder';

export default function Portfolio() {
  const [openId, setOpenId] = useState(null);
  const [returnToId, setReturnToId] = useState(null);
  const [isDark, toggleTheme] = useTheme();
  const openIndex = CASE_STUDY_ORDER.findIndex((project) => project.id === openId);

  // After closing a case study, put the reader back on the project they came from.
  useEffect(() => {
    if (openId || !returnToId) return;
    const control = document.getElementById(`project-${returnToId}`);
    control?.scrollIntoView({ block: 'center', behavior: 'instant' });
    control?.focus({ preventScroll: true });
  }, [openId, returnToId]);

  if (openIndex >= 0) {
    const project = CASE_STUDY_ORDER[openIndex];
    const nextProject = CASE_STUDY_ORDER.length > 1
      ? CASE_STUDY_ORDER[(openIndex + 1) % CASE_STUDY_ORDER.length]
      : null;
    return (
      <ProjectCaseStudy
        key={project.id}
        project={project}
        nextProject={nextProject}
        onNext={() => setOpenId(nextProject?.id)}
        onBack={() => {
          setReturnToId(project.id);
          setOpenId(null);
        }}
        isDark={isDark}
        onToggleTheme={toggleTheme}
      />
    );
  }

  return (
    <div id="top">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50 focus:rounded focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">
        Skip to content
      </a>
      <SiteHeader isDark={isDark} onToggleTheme={toggleTheme} />
      <main id="main" className="page">
        <Intro />
        <Experience />
        <Projects onOpen={setOpenId} />
        <Experience id="other-experience" title="Other experience" track="other" />
        <Skills />
        <About />
        <Contact />
      </main>
      <footer className="border-t border-line">
        <div className="page flex flex-wrap items-center justify-between gap-4 py-6 text-sm text-muted">
          <p>© 2026 {PROFILE.name}</p>
          <a href="#top" className="link">Back to top</a>
        </div>
      </footer>
    </div>
  );
}
