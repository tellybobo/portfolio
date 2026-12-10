import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faEnvelope } from "@fortawesome/free-solid-svg-icons";

export default function Hero() {
    return (
        <section className="mx-auto max-w-4xl px-6 py-20 md:py-32">
            <div>
                <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight text-gray-900 leading-tight">
                    Turning Ideas into Code,
                    <span className="text-blue-600"> Building Experiences</span>
                </h1>
                <p className="mt-6 max-w-2xl text-base md:text-lg leading-relaxed text-gray-600">
                    I'm Agbor Etah Polycarp, a Full-Stack Developer focused on
                    building modern, responsive, and user-friendly web
                    applications. I turn ideas into practical digital solutions
                    through clean code, thoughtful design, and continuous
                    learning.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                    <a
                        href="#projects"
                        className="inline-flex items-center gap-2
bg-blue-600 text-white px-6 py-3
rounded-lg font-semibold
shadow-md shadow-blue-600/20
hover:bg-blue-700 hover:shadow-lg
hover:-translate-y-1
transition-all duration-300"
                    >
                        View My Projects
                        <FontAwesomeIcon icon={faArrowRight} />
                    </a>
                    <a
                        href="#contact"
                        className="inline-flex items-center gap-2 rounded-lg border border-blue-600 px-6 py-3 font-semibold text-blue-600 transition hover:bg-blue-50"
                    >
                        Contact Me
                        <FontAwesomeIcon icon={faEnvelope} />
                    </a>
                </div>
            </div>
        </section>
    );
}
