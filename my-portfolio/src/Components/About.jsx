export default function About() {
    const skills = [
        "React",
        "Node.js",
        "Express",
        "MongoDB",
        "Tailwind CSS",
        "JavaScript",
        "WordPress",
        "WooCommerce",
        "SEO",
    ];
    return (
        <section
            id="about"
            className="mx-auto max-w-5xl px-6 py-20"
        >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-gray-900">
                About <span className="text-blue-600">Me</span>
            </h2>
            <p className="mt-6 max-w-2xl text-gray-600 leading-relaxed">
                I'm a full-stack web developer based in Cameroon. I build
                responsive web apps with React, Node.js, Express and MongoDB,
                from the interface to the API to deployment. I've shipped two
                full-stack projects: a shipment tracking system and an expense
                tracker with secure login and charts. I'm open to freelance work
                and remote roles. I also build WordPress/WooCommerce sites and
                do SEO.
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
                {skills.map((skill) => (
                    <span
                        key={skill}
                        className="rounded-full bg-blue-50 px-3 py-1 text-sm text-blue-700"
                    >
                        {skill}
                    </span>
                ))}
            </div>
        </section>
    );
}
