import "./Skills.css";

export default function Skills() {
  const skills = [
    {
      category: "Frontend",
      icon: "💻",
      items: [
        { name: "HTML", level: 90 },
        { name: "CSS", level: 85 },
        { name: "JavaScript", level: 80 },
        { name: "React", level: 82 },
        { name: "Tailwind CSS", level: 78 },
      ],
    },
    {
      category: "Backend",
      icon: "⚙️",
      items: [
        { name: "Node.js", level: 70 },
        { name: "Express.js", level: 72 },
      ],
    },
    {
      category: "Database",
      icon: "🗄️",
      items: [
        { name: "MongoDB", level: 68 },
        { name: "Supabase", level: 78 },
      ],
    },
    {
      category: "Programming",
      icon: "🚀",
      items: [
        { name: "Java", level: 80 },
        { name: "C Programming", level: 75 },
      ],
    },
  ];

  return (
    <section className="skills-section" id="skills">

      <div className="skills-header">

        <p className="skills-tag">
          TECH STACK
        </p>

        <h2 className="skills-title">
          TOOLS I USE TO BUILD
          <br />
          DIGITAL EXPERIENCES
        </h2>

        <p className="skills-description">
          My toolkit focuses on modern web
          technologies, scalable architecture,
          clean UI systems, and efficient
          development workflows.
        </p>

      </div>

      <div className="skills-bento">

        {skills.map((group) => (
          <div
            key={group.category}
            className="skill-card"
          >

            <div className="card-top">
              <span className="emoji">
                {group.icon}
              </span>

              <h3>{group.category}</h3>
            </div>

            {group.items.map((skill) => (
              <div
                key={skill.name}
                className="skill"
              >

                <div className="skill-info">
                  <span>{skill.name}</span>
                  <span>{skill.level}%</span>
                </div>

                <div className="progress">
                  <div
                    className="progress-fill"
                    style={{
                      width: `${skill.level}%`,
                    }}
                  />
                </div>

              </div>
            ))}

          </div>
        ))}

        <div className="skill-card large-card">

          <span className="mini-label">
            CURRENT FOCUS
          </span>

          <h3>
            Full Stack Development
          </h3>

          <p>
            Building modern web applications
            using React, Node.js, Express,
            Supabase and scalable UI systems.
          </p>

          <div className="focus-tags">

            <span>React</span>
            <span>Node.js</span>
            <span>Supabase</span>
            <span>Java</span>
            <span>Git</span>

          </div>

        </div>

        <div className="skill-card tools-card">

          <span className="mini-label">
            DEVELOPMENT TOOLS
          </span>

          <div className="tool-grid">

            <span>VS Code</span>
            <span>Git</span>
            <span>GitHub</span>
            <span>Figma</span>
            <span>Vercel</span>
            <span>Postman</span>

          </div>

        </div>

      </div>

    </section>
  );
}