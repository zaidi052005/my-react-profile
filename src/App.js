import githubLogo from './github-logo.png';
import linkedinLogo from './linkedin-logo.png';
import profilePic from './katkoot.png';  // Add this line

import './App.css';
function App() {
  return(
    <>
    <div className='background'>
      <Header />
      <Projects />
      <Contact />
      <About />

    </div> 

    </>
  )
}



function Header() {
  return (
    <>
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

   
      <nav className='wow'>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
        <a href="#about">About Me</a>
      </nav>
    </>
  );
}

function Projects() {
  return (
    <div>
      <h2><strong>Projects</strong> </h2>
      <p>Here are some of my projects:</p>
         <div className="projects-container">
        {/* Card 1 */}
        <div className="project-card">
          <div className="project-image"></div>
          <h3>Project Title</h3>
          <p>Description here</p>
          <a className="project-link" href="">View Project</a>
        </div>

        {/* Card 2 */}
        <div className="project-card">
          <div className="project-image"></div>
          <h3>Project Title</h3>
          <p>Description here</p>
          <a className="project-link" href="">View Project</a>
        </div>

        {/* Card 3 */}
        <div className="project-card">
          <div className="project-image"></div>
          <h3>Project Title</h3>
          <p>Description here</p>
          <a className="project-link" href="">View Project</a>
        </div>
      </div>
    </div>
  )
}


function Contact() {
  return (
    <div className='contacts-section'>  {/* Changed from contact-card */}
      <h2 id="contact"><strong>Contact</strong></h2>
      <p>Feel free to reach out to me through any of the following methods:</p>
      
      <div className="contacts-card">  {/* This matches your CSS */}
        {/* Card 1 */}
        <div className="contact-card">
          <h3>Email</h3>
          <p>zaidmustafaalwash@gmail.com</p>
        </div>
        
        {/* Card 2 */}
        <div className="contact-card">
          <h3>Phone</h3>
          <p>6479834214</p>
        </div>
      </div>
    </div>
  )
}


  


function About() {
  return (
    <section id="about" className="about-section">
      <h1><strong>About Me</strong></h1>

      <div className="about-container">
        <div className="about-image">
          <img src={profilePic} className="about-pic" alt="Zaid Alwash" />
        </div>

        <div className="about-text">
          <p>
            Hi! I'm Zaid Alwash, a passionate developer and lifelong learner. I enjoy creating
            clean, modern web applications and exploring new technologies. In my free time, I like
            reading, coding projects, and improving my skills every day.
          </p>
        </div>
      </div>
    </section>
  );
}


export default App;