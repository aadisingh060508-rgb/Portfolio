import "./Participation.css";

export default function Participation() {
  const achievements = [
    {
      year: "2026",
      title: "Shark Tank - Elite Formus",
      type: "Startup Pitch",
      description:
        "Presented an AI-powered startup concept designed to help aspiring entrepreneurs validate their business ideas before investing significant time or money. The platform acted as an intelligent consultant, analyzing market demand, competition, feasibility, monetization potential, and risks. By leveraging AI-driven insights, the system could estimate whether a startup idea had a strong chance of success or required refinement, helping founders make more informed decisions.",
    },

    {
      year: "2026",
      title: "Google Build & Beyond Hackathon",
      type: "Hackathon Project",
      description:
        "Developed Paisa Buddy, a smart financial management platform focused on helping students and young professionals track expenses, manage budgets, and improve spending habits. The platform included expense categorization, spending analytics, monthly summaries, and future planning features. The goal was to simplify personal finance using an intuitive and accessible user experience.",
    },

    {
      year: "2026",
      title: "Innova Hackathon",
      type: "Innovation Challenge",
      description:
        "Collaborated with a multidisciplinary team to transform an idea into a functional prototype within a limited timeframe. Focused on problem-solving, rapid development, user-centric design, and technical execution while presenting solutions to mentors and judges. The experience strengthened teamwork, adaptability, and product development skills.",
    },

    {
      year: "2026",
      title: "Content Creation",
      type: "Educational Technology",
      description:
        "Created an informative video titled '5 AI Tools That Are Going To Change 2026'. The content explored emerging AI technologies, practical use cases, productivity enhancements, and the growing impact of AI across industries. The project improved research, communication, storytelling, and audience engagement skills.",
    },

    {
      year: "2025-2026",
      title: "Web Development Journey",
      type: "Continuous Learning",
      description:
        "Built multiple React-based applications while learning frontend and backend development. Explored UI/UX principles, API integrations, database management, authentication systems, and deployment workflows. Consistently focused on improving engineering practices and creating production-quality web experiences.",
    },
  ];

  return (
    <section className="participation-section" id="participation">

      <div className="participation-header">

        <p className="section-tag">
          EXPERIENCE & ACHIEVEMENTS
        </p>

        <h2 className="section-title">
          BUILDING.
          <br />
          LEARNING.
          <br />
          SHARING.
        </h2>

        <p className="section-description">
          Every project, competition, and challenge has
          contributed to my growth as a developer,
          problem-solver, and future software engineer.
        </p>

      </div>

      <div className="timeline">

        {achievements.map((item, index) => (
          <div
            key={index}
            className="timeline-item"
          >

            <div className="timeline-left">

              <div className="timeline-dot"></div>

              <span className="timeline-year">
                {item.year}
              </span>

            </div>

            <div className="timeline-card">

              <span className="card-type">
                {item.type}
              </span>

              <h3>{item.title}</h3>

              <p>{item.description}</p>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
}