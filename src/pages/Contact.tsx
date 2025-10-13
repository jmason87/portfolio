export default function Contact() {
  return (
    <main className="page-main">
      <div className="page-card contact-card">
        <h1>Let's Connect</h1>
        <div className="contact-icons contact-icons-row">
          <a href="mailto:joewebdev87@gmail.com" title="Email">
            <img
              src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg"
              alt="Email"
              className="contact-icon"
            />
          </a>
          <a
            href="https://github.com/jmason87"
            target="_blank"
            rel="noopener noreferrer"
            title="GitHub"
          >
            <img
              src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg"
              alt="GitHub"
              className="contact-icon"
            />
          </a>
          <a
            href="https://www.linkedin.com/in/joemason87"
            target="_blank"
            rel="noopener noreferrer"
            title="LinkedIn"
          >
            <img
              src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg"
              alt="LinkedIn"
              className="contact-icon"
            />
          </a>
        </div>
      </div>
    </main>
  );
}
