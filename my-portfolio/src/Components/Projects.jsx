import { projects } from "../data/projects";
import ProjectCard from "./ProjectCard";
export default function Projects() {
    return (
        <section
            id="projects"
            className="mx-auto max-w-5xl px-6 py-20"
        >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-gray-900">
                My <span className="text-blue-600">Projects</span>
            </h2>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
                {projects.map((project) => (
                    <ProjectCard
                        key={project.title}
                        project={project}
                    />
                ))}
            </div>
        </section>
    );
}
