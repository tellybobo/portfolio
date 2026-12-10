export default function ProjectCard({ project }) {
    return (
        <article className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <h3 className="text-xl font-semibold text-gray-900">
                {project.title}
            </h3>
            <p className="mt-2 text-gray-600">{project.description}</p>
            <ul className="list-disc pl-5 space-y-1 text-gray-600 mt-4">
                {project.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                ))}
            </ul>
            <div className="flex flex-wrap gap-2 mt-4">
                {project.tech.map((item) => (
                    <span
                        key={item}
                        className="rounded-full bg-blue-50 px-3 py-1 text-sm text-blue-700"
                    >
                        {item}
                    </span>
                ))}
            </div>
            {project.note && (
                <p className="mt-4 text-sm text-gray-500">{project.note}</p>
            )}

            <div className="mt-6 flex flex-wrap gap-3">
                <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2
bg-blue-600 text-white px-6 py-3
rounded-lg font-semibold
hover:bg-blue-700 hover:shadow-lg
transition-all"
                >
                    Live demo
                </a>
                <a
                    href={project.GitHub}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center rounded-lg border border-blue-600 px-6 py-3 font-semibold text-blue-600 transition hover:bg-blue-50"
                >
                    Github
                </a>
            </div>
        </article>
    );
}
