import "./Contact.css";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaPhone,
} from "react-icons/fa";

export default function Contact() {
  return (
    <section className="contact-section" id="contact">

      <div className="contact-header">

        <p className="contact-tag">
          CONTACT
        </p>

        <h2 className="contact-title">
          LET'S BUILD
          <br />
          SOMETHING
          <br />
          AMAZING.
        </h2>

        <p className="contact-description">
          Whether it's a project, startup idea,
          collaboration, hackathon, or simply a
          conversation about technology, I'm always
          open to connecting with ambitious people.
        </p>

      </div>

      <div className="contact-grid">

        <div className="contact-info-card">

          <span className="mini-label">
            GET IN TOUCH
          </span>

          <h3>
            Available For Opportunities
          </h3>

          <p>
            Currently focused on Software
            Engineering, Full Stack Development,
            Hackathons, and building meaningful
            products.
          </p>

          <div className="availability">

            <div className="pulse"></div>

            Open To Collaboration

          </div>

          <div className="contact-methods">

            <div className="contact-item">
              <FaEnvelope />
              <span>
                yourmail@gmail.com
              </span>
            </div>

            <div className="contact-item">
              <FaPhone />
              <span>
                +91 XXXXX XXXXX
              </span>
            </div>

          </div>

          <div className="social-links">

            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
            >
              <FaGithub />
            </a>

            <a
              href="https://linkedin.com/"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin />
            </a>

          </div>

        </div>

        <div className="contact-form-card">

          <span className="mini-label">
            SEND MESSAGE
          </span>

          <form>

            <div className="input-group">

              <input
                type="text"
                placeholder="Your Name"
                required
              />

            </div>

            <div className="input-group">

              <input
                type="email"
                placeholder="Your Email"
                required
              />

            </div>

            <div className="input-group">

              <input
                type="text"
                placeholder="Subject"
                required
              />

            </div>

            <div className="input-group">

              <textarea
                rows="6"
                placeholder="Tell me about your project..."
              />

            </div>

            <button
              type="submit"
              className="send-btn"
            >
              Send Message →
            </button>

          </form>

        </div>

      </div>

    </section>
  );
}