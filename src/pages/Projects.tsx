import './Projects.css';
import envBorderImage from '../assets/env-bordV2.png';

export default function Projects() {
  return (
    <main className="page-main">
      <div className="page-card projects-card">
        <h1>Projects</h1>
        <div className="projects-grid">
          <div className="project">
            <h2>Env Border</h2>
            <p>A Chrome and Firefox extension that visually distinguishes between development environments by adding color-coded borders around your browser window. Automatically recognizes local, QA, staging, and production environments based on domain matching, helping developers quickly identify which environment they're working in at a glance.</p>
            <img src={envBorderImage} alt="Env Border Extension" className="project-image" />
            <div className="project-links">
              <a href="https://chromewebstore.google.com/detail/env-border/imioapnclmdfnmoaackmnfnkinlojhng" target="_blank" rel="noopener noreferrer">Chrome Web Store</a>
              <a href="#" target="_blank" rel="noopener noreferrer">Firefox Add-ons</a>
              <a href="https://github.com/jmason87/env-border" target="_blank" rel="noopener noreferrer">GitHub Repository</a>
            </div>
          </div>
          <div className="project">
            <h2>Project Placeholder</h2>
            <p>Details coming soon.</p>
            <div className="project-image-placeholder">Image Placeholder</div>
          </div>
        </div>
      </div>
    </main>
  );
}
