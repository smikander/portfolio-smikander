
import React from 'react';
import './Projects.css';
import { useTranslation } from 'react-i18next';

const personalProjects = [
  {
    id: 'componentLibrary',
    technologies: 'React · TypeScript · Tailwind CSS · Vite · Vitest · GitHub Actions',
    github: 'https://github.com/smikander/ui-component-library',
    demo: 'https://smikander.github.io/ui-component-library/',
  },
  {
    id: 'auroraWatch',
    technologies: 'Next.js · React · JavaScript · REST API · Vitest',
    github: 'https://github.com/smikander/aurora-watch-2.0',
  },
  {
    id: 'learningWatch',
    technologies: 'Python · Flask · LM Studio · REST API · RSS · pytest',
    github: 'https://github.com/smikander/technology-learning-watch',
  },
  {
    id: 'voikko',
    technologies: 'Python · Flask · Voikko · JavaScript · HTML · CSS',
    github: 'https://github.com/smikander/voikko-oikoluku',
  },
  {
    id: 'login',
    technologies: 'React · Node.js · Express · MySQL · REST API',
    github: 'https://github.com/smikander/login-project',
  }
];

const Projects = () => {
  const { t } = useTranslation();

  return (
    <section id="projects" className="projects">

      <div className="professional-experience">
        <h2 className="projects-title">
          {t('projects.professionalTitle')}
        </h2>

        <article className="project-card professional-card">
          <h3 className="project-title">
            {t('projects.ecommerce.title')}
          </h3>

          <p className="project-description">
            {t('projects.ecommerce.description')}
          </p>

          <p className="project-technologies">
            Adobe Commerce · JavaScript · PHP · HTML · CSS/LESS
          </p>
        </article>
      </div>

      <div className="personal-projects">
        <h2 className="projects-title">
          {t('projects.personalTitle')}
        </h2>

        <p className="projects-intro">
          {t('projects.personalIntro')}
        </p>

        <div className="projects-grid">
          {personalProjects.map((project) => (
            <article className="project-card" key={project.id}>
              <h3 className="project-title">
                {t(`projects.${project.id}.title`)}
              </h3>

              <p className="project-description">
                {t(`projects.${project.id}.description`)}
              </p>

              <p className="project-technologies">
                {project.technologies}
              </p>

              <div className="project-links">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                  >
                    {t('projects.viewCode')}
                  </a>
                )}

                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                  >
                    {t('projects.viewDemo')}
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

    </section>
  );
};

export default Projects;
