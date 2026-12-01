import FadeInSection from "../fade-in-section/FadeInSection";
import './MyProjects.css'
import githubIcon from '../../assets/github.svg';
import externalLinkIcon from '../../assets/link-external.svg';

const projects = [
  { id: 1, name: "Portfolio", description: "A responsive portfolio website built with React and TypeScript.", tools: ["React", "TypeScript", "HTML/CSS", "Vite", "Figma"], githubUrl: "https://github.com/kalyah-ui/portfolio-project" },
  {
    id: 2,
    name: "Loam",
    description: "An agricultural intelligence platform that combines climate, geospatial, and NASA Earth observation data to support land evaluation and crop planning.",
    tools: ["React", "FastAPI", "Google Cloud", "Mapbox", "Geospatial Analytics"],
    githubUrl: "https://github.com/kalyah-ui/nasa-space-apps-2026",
    demoUrl: "https://www.myloam.earth/"
  },
  { id: 3, name: "Temperature & Humidity Sensor", description: "A simple sensor that uses a Raspberry Pi for monitoring environmental conditions.", tools: ["Raspberry Pi", "Android Studio", "Flutter", "Python"] },
  {
    id: 4,
    name: "ER Angel",
    description: "An AI-powered patient monitoring system that analyzes webcam-derived health signals and generates prioritized risk alerts.",
    tools: ["React", "Node.js", "SQLite", "Presage", "Docker"],
    githubUrl: "https://github.com/kalyah-ui/er-angel"
  },
];

function ProjectCard({ project }: { project: { id: number; name: string; description: string; tools: string[]; githubUrl?: string; demoUrl?: string } }) {
  return (
    <div className={`project-card${project.githubUrl || project.demoUrl ? " has-project-link" : ""}`}>
      {(project.demoUrl || project.githubUrl) && (
        <div className="project-links">
          {project.demoUrl && (
            <a
              className="project-demo-link"
              href={project.demoUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open ${project.name} live demo in a new tab`}
            >
              <img src={externalLinkIcon} alt="" />
            </a>
          )}
          {project.githubUrl && (
            <a
              className="project-github-link"
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open ${project.name} on GitHub in a new tab`}
            >
              <img src={githubIcon} alt="" />
            </a>
          )}
        </div>
      )}
      <h3 className="project-title">{project.name}</h3>
      <p className="project-description">{project.description}</p>

      <div className="project-tools">
        {project.tools.map((tool) => (
          <span key={tool} className="tool-badge">
            {tool}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function ProjectCatalog() {
  return (
    <div className="project-grid">
      {projects.map((project) => (
        <FadeInSection key={project.id} direction="down">
          <ProjectCard project={project} />
        </FadeInSection>
      ))}
    </div>

  );
}
