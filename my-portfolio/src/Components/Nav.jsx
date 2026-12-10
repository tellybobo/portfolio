import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faXmark } from "@fortawesome/free-solid-svg-icons";

const links = [
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
    { label: "Skills", href: "skills" },
    {
        label: "CV",
        href: "/Agbor-Etah-Polycarp-Developer-CV.pdf",
    },
];

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    return (
        <nav className="relative flex items-center justify-between px-8 py-5 bg-white shadow-sm">
            <a
                href="#"
                className="text-2xl font-bold text-blue-600"
            >
                Agbor Etah Polycarp
            </a>
            <ul
                className={`
    ${menuOpen ? "flex" : "hidden"}
    flex-col gap-4
    absolute top-full left-0 w-full
    bg-white p-6 shadow-md z-50
    md:flex md:flex-row md:static md:w-auto
    md:bg-transparent md:p-0 md:shadow-none`}
            >
                {links.map((link) => (
                    <li key={link.href}>
                        <a
                            href={link.href}
                            onClick={() => setMenuOpen(false)}
                            className="hover:text-blue-600 text-gray-600 font-medium"
                        >
                            {link.label}
                        </a>
                    </li>
                ))}
            </ul>

            <button
                aria-label="Toggle menu"
                onClick={() => setMenuOpen(!menuOpen)}
                className="md:hidden text-2xl"
            >
                <FontAwesomeIcon icon={menuOpen ? faXmark : faBars} />
            </button>
        </nav>
    );
}
