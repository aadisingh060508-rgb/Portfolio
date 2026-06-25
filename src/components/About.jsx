import { useState } from "react";
import profile from "./profile.jpg.jpeg"
import "./About.css";

export default function About() {
  const [title, setTitle] = useState(
    "BUILDING DIGITAL BRIDGES BETWEEN COMPLEX CODE AND HUMAN IDEAS"
  );

  const original =
    "BUILDING DIGITAL BRIDGES BETWEEN COMPLEX CODE AND HUMAN IDEAS";

  const chars =
    "!<>-_\\/[]{}—=+*^?#________ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

  const scramble = () => {
    let iteration = 0;

    const interval = setInterval(() => {
      setTitle(
        original
          .split("")
          .map((letter, index) => {
            if (index < iteration) {
              return original[index];
            }

            return chars[
              Math.floor(Math.random() * chars.length)
            ];
          })
          .join("")
      );

      if (iteration >= original.length) {
        clearInterval(interval);
      }

      iteration += 1 / 2;
    }, 25);
  };

  return (
    <section className="about-section" id="about">

      <div className="hero-grid">

        <div className="hero-left">

          <p className="intro-tag">
            SOFTWARE ENGINEER • REACT DEVELOPER
          </p>

          <h1
            className="hero-title"
            onMouseEnter={scramble}
          >
            {title}
          </h1>

          <p className="hero-description">
            I enjoy turning ideas into real products,
            blending modern web technologies with
            thoughtful user experiences. My focus is
            creating applications that feel fast,
            intuitive, and visually memorable.
          </p>

          <div className="hero-buttons">
            <button>View Projects</button>
            <button className="outline">
              Contact Me
            </button>
          </div>

        </div>

        <div className="hero-right">

          <div className="image-container">

            <img
              src="/profile.jpg"
              alt="Profile"
              className="main-image"
            />

            <img
              src={profile}
              alt="Workspace"
              className="hover-image"
            />

          </div>

        </div>

      </div>

      <div className="info-grid">

        <div className="glass-card">
          <span>ABOUT ME</span>

          <h3>
            Diploma Student & Future Software Engineer
          </h3>

          <p>
            Passionate about React, Java,
            Full Stack Development and building
            products that solve meaningful problems.
          </p>
        </div>

        <div className="glass-card">
          <span>CURRENT FOCUS</span>

          <h3>
            React • Node.js • Supabase
          </h3>

          <p>
            Improving frontend engineering,
            backend integration and scalable
            application architecture.
          </p>
        </div>

        <div className="glass-card availability">

          <span>STATUS</span>

          <h3>
            Available For Collaboration
          </h3>

          <div className="status">
            <div className="pulse"></div>
            Open To Opportunities
          </div>

        </div>

        <div className="glass-card">

          <span>ACHIEVEMENTS</span>

          <h3>
            Elite Formus Internship Cleared
          </h3>

          <p>
            Participated in multiple hackathons
            including Innovax, WebCamp,
            and Unlock'd.
          </p>

        </div>

      </div>

    </section>
  );
}