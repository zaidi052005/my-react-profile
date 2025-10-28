import './App.css';

function Resume() {
  return (
    <div className="resume-page">
      <div className="resume-header">
        <h1>My Resume</h1>
        <a 
          href="/resume.pdf" 
          download="Zaid_Alwash_Resume.pdf"
          className="download-button"
        >
          Download Resume
        </a>
      </div>
      <iframe
        src="/resume.pdf"
        title="Resume"
        width="100%"
        height="100%"
        className="resume-iframe"
      />
    </div>
  );
}

export default Resume;
