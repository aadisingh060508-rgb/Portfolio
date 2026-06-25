import "./Experience.css";

export default function Experience() {
  const experiences = [
    {
      period: "2025 - Present",
      role: "Frontend Developer",
      company: "Personal Projects",
      description:
        "Built modern React applications focusing on reusable components, responsive design, state management, API integration, and deployment workflows. Worked extensively with React, JavaScript, Tailwind CSS, and Supabase.",
      skills: [
        "React",
        "JavaScript",
        "Tailwind",
        "Supabase",
        "Git"
      ]
    },

    {
      period: "2026",
      role: "Startup Founder",
      company: "AI Startup Validation Concept",
      description:
        "Designed and pitched an AI-powered platform that evaluates startup ideas by analyzing market demand, competition, feasibility, monetization opportunities, and potential risks. Presented the concept during the Elite Formus Shark Tank event.",
      skills: [
        "Product Thinking",
        "AI",
        "Research",
        "Pitching"
      ]
    },

    {
      period: "2026",
      role: "Hackathon Participant",
      company: "Google Bit N Build",
      description:
        "Built Paisa Buddy, a smart expense management platform designed to help students track spending, visualize financial habits, and improve budgeting through intuitive analytics and modern user experience.",
      skills: [
        "React",
        "UI Design",
        "Problem Solving",
        "Teamwork"
      ]
    },

    {
      period: "2026",
      role: "Content Creator",
      company: "Technology Education",
      description:
        "Created educational content explaining emerging technologies, AI tools, and productivity systems. Produced informative videos that simplify complex technical concepts for a wider audience.",
      skills: [
        "Research",
        "Communication",
        "Storytelling",
        "Presentation"
      ]
    }
  ];

  return (
    <section className="experience-section" id="experience">

      <div className="experience-header">

        <p className="experience-tag">
          EXPERIENCE
        </p>

        <h2 className="experience-title">
          LEARNING BY
          <br />
          BUILDING REAL
          <br />
          THINGS.
        </h2>

        <p className="experience-description">
          Every project, startup idea, hackathon,
          and challenge has helped me develop both
          technical expertise and problem-solving
          abilities.
        </p>

      </div>

      <div className="experience-grid">

        {experiences.map((exp, index) => (
          <div
            key={index}
            className="experience-card"
          >

            <div className="experience-period">
              {exp.period}
            </div>

            <div className="experience-content">

              <p className="company-name">
                {exp.company}
              </p>

              <h3>{exp.role}</h3>

              <p className="experience-text">
                {exp.description}
              </p>

              <div className="skill-tags">

                {exp.skills.map((skill) => (
                  <span key={skill}>
                    {skill}
                  </span>
                ))}

              </div>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
}