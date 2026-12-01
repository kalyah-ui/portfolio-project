import FadeInSection from "../fade-in-section/FadeInSection";
import './MyProjects.css'

const projects = [
  { id: 1, name: "Portfolio", description: "A responsive portfolio website built with React and TypeScript.", tools: ["React", "TypeScript", "HTML/CSS", "Vite", "Figma"] },
  {
    id: 2,
    name: "Loam",
    description: "An agricultural intelligence platform that combines climate, geospatial, and NASA Earth observation data to support land evaluation and crop planning.",
    tools: ["React", "FastAPI", "Google Cloud", "Mapbox", "Geospatial Analytics"]
  },
  { id: 3, name: "Temperature & Humidity Sensor", description: "A simple sensor that uses a Raspberry Pi for monitoring environmental conditions.", tools: ["Raspberry Pi", "Android Studio", "Flutter", "Python"] },
  {
    id: 4,
    name: "ER Angel",
    description: "An AI-powered patient monitoring system that analyzes webcam-derived health signals and generates prioritized risk alerts.",
    tools: ["React", "Node.js", "SQLite", "Presage", "Docker"]
  },
];

function ProjectCard({ project }: { project: { id: number; name: string; description: string; tools: string[] } }) {
  return (
    <div className="project-card">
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
