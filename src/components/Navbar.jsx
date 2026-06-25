import { useRef } from "react";
import "./navbar.css";
import Contact from "./Contact";

export default function Navbar() {
  const linksRef = useRef([]);

  const handleMouseMove = (e, index) => {
    const link = linksRef.current[index];

    const rect = link.getBoundingClientRect();

    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    link.style.transform = `
      translate(${x * 0.25}px, ${y * 0.25}px)
      scale(1.08)
    `;
  };

  const handleMouseLeave = (index) => {
    const link = linksRef.current[index];

    link.style.transform = `
      translate(0px,0px)
      scale(1)
    `;
  };

  const navItems = [
    "About",
    "Skills",
    "Participation",
    "Experience",
  ];

  return (
    <nav className="navbar-container">
      <div className="navbar-island">
        <div className="logo">
          ADITYA
        </div>

        <ul className="nav-links">
          {navItems.map((item, index) => (
            <li key={item}>
              <a
                href={`#${item.toLowerCase()}`}
                ref={(el) => (linksRef.current[index] = el)}
                className="nav-link"
                onMouseMove={(e) =>
                  handleMouseMove(e, index)
                }
                onMouseLeave={() =>
                  handleMouseLeave(index)
                }
              >
                {item}
              </a>
            </li>
          ))}
        </ul>

        <button className="contact-btn" onClick={Contact}>
          Let's Talk
        </button>
      </div>
    </nav>
  );
}