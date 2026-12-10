import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faGithub,
    faLinkedin,
    faXTwitter,
} from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";

const links = [
    {
        label: "GitHub",
        href: "https://github.com/tellybobo",
        icon: faGithub,
    },
    {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/agbor-polycarp-a17562454",
        icon: faLinkedin,
    },
    { label: "X", href: "https://x.com/TravisD09943379", icon: faXTwitter },
];

export default function Contact() {
    return (
        <section
            id="contact"
            className="mx-auto max-w-5xl px-6 py-20"
        >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-gray-900">
                Get In <span className="text-blue-600">Touch</span>
            </h2>
            <p className="mt-6 max-w-2xl text-gray-600 leading-relaxed">
                I'm currently open to freelance projects and remote
                opportunities where I can contribute my skills in full-stack
                development to building impactful web applications. If you're
                interested in working together or have an opportunity you'd like
                to discuss, the best way to reach me is via email.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
                <a
                    href="mailto:agborpolycarp1@gmail.com"
                    className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
                >
                    Email Me
                </a>
                <a
                    href="/Agbor-Etah-Polycarp-Developer-CV.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg border border-blue-600 px-6 py-3 font-semibold text-blue-600 transition hover:bg-blue-50"
                >
                    View CV
                </a>
            </div>

            <div className="mt-8 flex gap-4">
                {links.map((link) => (
                    <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={link.label}
                        className="text-2xl text-gray-500 transition hover:text-blue-600"
                    >
                        <FontAwesomeIcon icon={link.icon} />
                    </a>
                ))}
            </div>
        </section>
    );
}
