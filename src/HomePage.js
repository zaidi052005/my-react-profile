import githubLogo from './github-logo.png';
import './App.css';

import linkedinLogo from './linkedin-logo.png';
import profilePic from './katkoot.png';  // Add this line
function Header() {
  return (
    <div className ="yo">
  

      <div className='Top-Bar'>
        <a href = "https://github.com/zaidi052005" target="_blank" rel="noopener noreferrer">
          <img src={githubLogo} alt="GitHub Logo" />
          </a>

        <a href = "https://www.linkedin.com/in/zaid-alwash-647b3216a/" target="_blank" rel="noopener noreferrer">
          <img src={linkedinLogo} alt="LinkedIn Logo" />
        </a>

          <a className="resume-link" href="/resume.pdf" download="Awesome_CV.pdf">Download Resume</a>

      </div>


      <header>
              <img src={profilePic} className="PFP" alt="A picture of me" />

        <div className = "header-text">
        <h1>Hi, my name is Zaid Alwash</h1>
        <h2>Aspiring Developer / Computer Science Student</h2>
        <h3>Designing sleek, responsive, and user-focused web interfaces.</h3>

        </div>

        
      </header>
      <div className = "About-container">
      <h2><strong>About Me</strong></h2>
      <p>
      Hi! I’m a Computer Science student passionate about learning and exploring technology. I’m currently building my skills in programming with Python and experimenting with small projects to better understand how software works.

      I’m interested in web development, algorithms, and problem-solving, and I enjoy exploring new frameworks and tools that make coding more fun and efficient.

      I’m always excited to learn new technologies, improve my coding skills, and work on projects that challenge me to think creatively. My goal is to grow as a developer and eventually build projects that are useful and meaningful.      </p>
      
      
      </div>
    


   
    </div>
  );
}

export default Header;