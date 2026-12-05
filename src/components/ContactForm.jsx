import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FiLinkedin,
  FiGithub,
  FiFileText,
  FiArrowUpRight,
  FiArrowRight,
  FiSend,
  FiCheckCircle,
  FiAlertCircle,
  FiShield,
} from "react-icons/fi";

import "./ContactForm.css";

function ContactForm() {
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (isSending) return;

    const form = event.currentTarget;
    const formData = new FormData(form);

    setIsSending(true);
    setStatus("");

    formData.append("access_key", import.meta.env.VITE_WEB3FORMS_ACCESS_KEY);

    formData.append("subject", `Portfolio enquiry: ${formData.get("enquiry")}`);

    formData.append("from_name", "Kat Mann Portfolio");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.error("Contact form submission failed:", error);
      setStatus("error");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section className="contact-section" id="contact-form">
      <div className="contact-section-inner">
        <p className="contact-section-label">// GET IN TOUCH</p>

        <h2>
          Start a conversation<span>.</span>
        </h2>

        <div className="contact-section-grid">
          {/* CONTACT FORM */}

          <div className="contact-form-card">
            <h3>Send me a message.</h3>

            <p className="contact-form-intro">
              Fill in the form below and I'll get back to you as soon as I can.
            </p>

            <form className="contact-form" onSubmit={handleSubmit}>
              {/* SPAM PROTECTION */}

              <input
                type="checkbox"
                name="botcheck"
                style={{ display: "none" }}
                tabIndex={-1}
                autoComplete="off"
              />

              <div className="contact-form-field">
                <label htmlFor="name">
                  Your name <span>*</span>
                </label>

                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Your full name"
                  autoComplete="name"
                  required
                />
              </div>

              <div className="contact-form-field">
                <label htmlFor="email">
                  Email address <span>*</span>
                </label>

                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                />
              </div>

              <div className="contact-form-field">
                <label htmlFor="enquiry">
                  What are you getting in touch about?
                  <span> *</span>
                </label>

                <select id="enquiry" name="enquiry" defaultValue="" required>
                  <option value="" disabled>
                    Select an option
                  </option>

                  <option value="Professional opportunities">
                    Professional opportunities
                  </option>

                  <option value="Website design and development">
                    Website design & development
                  </option>

                  <option value="Web application development">
                    Web application development
                  </option>

                  <option value="Project collaboration">
                    Project collaboration
                  </option>

                  <option value="General enquiry">General enquiry</option>
                </select>
              </div>

              <div className="contact-form-field">
                <label htmlFor="message">
                  Your message <span>*</span>
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows="6"
                  placeholder="Tell me a little about what you have in mind..."
                  required
                />
              </div>

              <div className="contact-privacy-notice">
                <FiShield className="contact-privacy-icon" aria-hidden="true" />

                <div>
                  <strong>Your privacy matters.</strong>

                  <p>
                    Your information will be used to respond to your enquiry.
                    Read my <Link to="/privacy">privacy notice</Link> to find
                    out how your personal data is handled.
                  </p>
                </div>
              </div>

              <button
                type="submit"
                className="contact-submit-button"
                disabled={isSending}
              >
                {isSending ? "Sending..." : "Send message"}
                <FiSend aria-hidden="true" />
              </button>

              <p className="contact-form-note">* Required fields</p>

              {/* FORM FEEDBACK */}

              <div aria-live="polite">
                {status === "success" && (
                  <div className="contact-form-success">
                    <FiCheckCircle aria-hidden="true" />

                    <div>
                      <strong>Message sent!</strong>
                      <p>
                        Thanks for getting in touch. I'll get back to you as
                        soon as I can.
                      </p>
                    </div>
                  </div>
                )}

                {status === "error" && (
                  <div className="contact-form-error">
                    <FiAlertCircle aria-hidden="true" />

                    <div>
                      <strong>Something went wrong.</strong>
                      <p>
                        Your message couldn't be confirmed as sent. Please try
                        again in a moment.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </form>
          </div>

          {/* SOCIAL LINKS */}

          <div className="contact-social-cards">
            <div className="contact-social-card contact-linkedin">
              <FiLinkedin className="contact-social-icon" aria-hidden="true" />

              <h3>LinkedIn.</h3>

              <p>Connect with me and follow my journey into tech.</p>

              <a
                href="https://linkedin.com/in/kat-mann-677920294"
                target="_blank"
                rel="noopener noreferrer"
              >
                Let's connect
                <FiArrowUpRight aria-hidden="true" />
              </a>
            </div>

            <div className="contact-social-card contact-github">
              <FiGithub className="contact-social-icon" aria-hidden="true" />

              <h3>GitHub.</h3>

              <p>
                Explore my code, projects and what I'm currently working on.
              </p>

              <a
                href="https://github.com/Kat-Mann-Tech"
                target="_blank"
                rel="noopener noreferrer"
              >
                View my GitHub
                <FiArrowUpRight aria-hidden="true" />
              </a>
            </div>

            <div className="contact-social-card contact-cv">
              <FiFileText className="contact-social-icon" aria-hidden="true" />

              <h3>My CV.</h3>

              <p>
                Find out more about my experience, skills and qualifications.
              </p>

              <Link to="/cv">
                View my CV
                <FiArrowRight aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactForm;
