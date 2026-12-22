import { useEffect } from 'react';
import About from './components/About';
import Contact from './components/Contact';
import Experience from './components/Experience';
import Intro from './components/Intro';
import ProjectCaseStudy from './components/ProjectCaseStudy';
import Projects from './components/Projects';
import SiteHeader from './components/SiteHeader';
import Skills from './components/Skills';
import { PROFILE } from './data/profile';
import useProjectRoute from './hooks/useProjectRoute';
import useTheme from './hooks/useTheme';
import { CASE_STUDY_ORDER } from './lib/projectOrder';

const HOME_TITLE = 'Nathan Salman, cybersecurity';

export default function Portfolio() {
  const [isDark, toggleTheme] = useTheme();
  const { openId, close, replaceWith } = useProjectRoute();
  const openIndex = CASE_STUDY_ORDER.findIndex((project) => project.id === openId);
  const project = CASE_STUDY_ORDER[openIndex];

  useEffect(() => {
    document.title = project ? `${project.title}, Nathan Salman` : HOME_TITLE;
  }, [project]);

  if (project) {
    const nextProject = CASE_STUDY_ORDER[(openIndex + 1) % CASE_STUDY_ORDER.length];
    return (
      <ProjectCaseStudy
        key={project.id}
        project={project}
        nextProject={nextProject}
        onNext={() => replaceWith(nextProject.id)}
        onBack={close}
        isDark={isDark}
        onToggleTheme={toggleTheme}
      />
    );
  }

  return (
    <div id="top">
      <a href="#main" className="skip-link">Skip to content</a>
      <SiteHeader isDark={isDark} onToggleTheme={toggleTheme} />
      <main id="main">
        <Intro />
        <Projects />
        <Experience />
        <Skills />
        <About />
        <Contact />
      </main>
      <footer className="page flex flex-wrap items-center justify-between gap-4 py-8 text-sm text-muted">
        <p>{PROFILE.name}, Seattle</p>
        <a href="#top" className="link">Back to top</a>
      </footer>
    </div>
  );
}
