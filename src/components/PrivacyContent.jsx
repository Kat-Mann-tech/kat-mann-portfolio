import { Link } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";
import "./PrivacyContent.css";

function PrivacyContent() {
  return (
    <section className="privacy-content">
      <div className="privacy-content-inner">
        <div className="privacy-content-card">
          <section className="privacy-section">
            <h2>
              1. Who I am<span>.</span>
            </h2>

            <p>
              I am Kat Mann, a web developer and designer based in Bristol,
              United Kingdom.
            </p>

            <p>
              I am the data controller responsible for the personal information
              collected through this website.
            </p>

            <p>
              If you have any questions about this privacy notice or how your
              information is handled, you can contact me at{" "}
              <a href="mailto:hello@katmann.co.uk">hello@katmann.co.uk</a>.
            </p>
          </section>

          <section className="privacy-section">
            <h2>
              2. Information I collect<span>.</span>
            </h2>

            <p>
              When you contact me through this website, I collect the
              information you choose to provide, including:
            </p>

            <ul>
              <li>Your name.</li>
              <li>Your email address.</li>
              <li>The nature of your enquiry.</li>
              <li>The contents of your message.</li>
            </ul>

            <p>
              You are not required to provide personal information simply to
              browse this website. However, if you choose to submit an enquiry
              using the contact form, you must complete the required fields so
              that I can respond to your enquiry.
            </p>

            <p>
              Technical information, such as your IP address and browser
              information, may be processed by Cloudflare, my website hosting
              provider, to deliver the website, maintain its performance and
              protect it against security threats.
            </p>
          </section>

          <section className="privacy-section">
            <h2>
              3. How I use your information<span>.</span>
            </h2>

            <p>I use your personal information to:</p>

            <ul>
              <li>Respond to your enquiries.</li>
              <li>Discuss potential projects and collaborations.</li>
              <li>Provide information about my services.</li>
              <li>Manage professional communications.</li>
              <li>Maintain the security of my website.</li>
            </ul>

            <p>
              My lawful basis for processing general enquiries and maintaining
              website security is legitimate interests under the UK GDPR. These
              interests include communicating with people who contact me and
              operating a secure professional website.
            </p>

            <p>
              Where you enquire about entering into a contract with me, I may
              process your information to take steps at your request before
              entering into that contract.
            </p>

            <p>
              Where necessary, information may also be retained to comply with
              legal obligations.
            </p>

            <p>
              I do not sell your personal information or use enquiry details for
              unsolicited marketing.
            </p>
          </section>

          <section className="privacy-section">
            <h2>
              4. Third-party services<span>.</span>
            </h2>

            <p>
              This website uses third-party services to operate and manage
              communications.
            </p>

            <h3>Web3Forms</h3>

            <p>
              Web3Forms processes contact form submissions and forwards them to
              my email inbox. Information submitted through the contact form is
              processed by this service.
            </p>

            <h3>Microsoft Exchange Online</h3>

            <p>
              I use Microsoft Exchange Online, part of Microsoft's business
              email services, to receive, store and respond to enquiries and
              manage professional correspondence. Personal information is
              processed under Microsoft's commercial Data Protection Addendum.
            </p>

            <h3>Cloudflare</h3>

            <p>
              This website is hosted using Cloudflare Pages. Cloudflare may
              process technical information to deliver website content, maintain
              performance and protect against security threats.
            </p>

            <h3>International data transfers</h3>

            <p>
              Some of the service providers I use operate internationally,
              meaning personal information may be processed outside the United
              Kingdom.
            </p>

            <p>
              Web3Forms, Microsoft and Cloudflare provide contractual safeguards
              for international data transfers through their respective data
              processing agreements, including standard contractual clauses and
              UK transfer provisions where applicable.
            </p>

            <p>
              Further information about these safeguards is available in the
              providers' data protection agreements:
            </p>

            <ul>
              <li>
                <a
                  href="https://web3forms.com/dpa"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Web3Forms Data Processing Agreement
                </a>
              </li>

              <li>
                <a
                  href="https://www.microsoft.com/licensing/docs/view/Microsoft-Products-and-Services-Data-Protection-Addendum-DPA"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Microsoft Data Protection Addendum
                </a>
              </li>

              <li>
                <a
                  href="https://www.cloudflare.com/cloudflare-customer-dpa/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Cloudflare Data Processing Agreement
                </a>
              </li>
            </ul>

            <p>
              Please contact me if you would like further information about
              international data transfers or the safeguards applicable to your
              information.
            </p>
          </section>

          <section className="privacy-section">
            <h2>
              5. How long I keep your information<span>.</span>
            </h2>

            <p>
              I retain personal information only for as long as necessary for
              the purpose for which it was collected.
            </p>

            <ul>
              <li>
                <strong>Contact form submissions:</strong> My Web3Forms account
                is configured with a 30-day data retention policy.
              </li>

              <li>
                <strong>General enquiries:</strong> Email correspondence is
                retained for up to 12 months after the enquiry is resolved,
                unless there is a legitimate reason to retain it for longer.
              </li>

              <li>
                <strong>Client records:</strong> Information relating to client
                projects may be retained for longer where necessary to fulfil
                contractual, accounting or legal obligations.
              </li>
            </ul>
          </section>

          <section className="privacy-section">
            <h2>
              6. Cookies and website analytics<span>.</span>
            </h2>

            <p>
              This website does not currently use Google Analytics, advertising
              trackers or other dedicated visitor analytics tools.
            </p>

            <p>
              Essential technical services may use cookies or similar
              technologies where necessary to deliver and protect the website.
            </p>

            <p>
              If analytics or other non-essential tracking technologies are
              introduced in the future, this notice will be updated and
              appropriate privacy controls will be provided.
            </p>
          </section>

          <section className="privacy-section">
            <h2>
              7. Your data protection rights<span>.</span>
            </h2>

            <p>
              Under UK data protection law, you have rights relating to your
              personal information. Depending on the circumstances, these
              include the right to:
            </p>

            <ul>
              <li>Access your personal information.</li>
              <li>Correct inaccurate or incomplete information.</li>
              <li>Request deletion of your information.</li>
              <li>Request restrictions on its processing.</li>
              <li>Request portability of your information.</li>
            </ul>

            <div className="privacy-rights-note">
              <strong>Your right to object</strong>

              <p>
                You have the right to object to the processing of your personal
                information where I rely on legitimate interests.
              </p>
            </div>

            <p>
              I do not use your personal information to make solely automated
              decisions that have legal or similarly significant effects on you.
            </p>

            <p>
              To exercise your rights, please contact me using the email address
              below.
            </p>
          </section>

          <section className="privacy-section">
            <h2>
              8. External websites<span>.</span>
            </h2>

            <p>
              This website contains links to external websites, including
              LinkedIn, GitHub and websites featured in my portfolio.
            </p>

            <p>
              I am not responsible for the privacy practices of these websites.
              Please refer to their own privacy notices when visiting them.
            </p>
          </section>

          <section className="privacy-section">
            <h2>
              9. Contact and complaints<span>.</span>
            </h2>

            <p>
              If you have any questions or concerns about your personal
              information, please contact me at{" "}
              <a href="mailto:hello@katmann.co.uk">hello@katmann.co.uk</a>.
            </p>

            <p>
              You also have the right to raise a complaint with the Information
              Commissioner's Office (ICO), the UK data protection regulator.
            </p>

            <p>
              Website:{" "}
              <a
                href="https://ico.org.uk/make-a-complaint/"
                target="_blank"
                rel="noopener noreferrer"
              >
                ico.org.uk
              </a>
            </p>
          </section>

          <section className="privacy-section">
            <h2>
              10. Changes to this notice<span>.</span>
            </h2>

            <p>
              This privacy notice may be updated from time to time to reflect
              changes to this website, the services I use or applicable data
              protection requirements.
            </p>

            <p>The latest version will always be available on this page.</p>
          </section>
        </div>

        <Link to="/contact" className="privacy-back-link">
          <FiArrowLeft aria-hidden="true" />
          Back to contact
        </Link>
      </div>
    </section>
  );
}

export default PrivacyContent;
