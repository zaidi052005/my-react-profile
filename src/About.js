import profilePic from './katkoot.png';
import './App.css';
import pythonLogo from './images/pythonlogo.jpeg';
import jsLogo from './images/jslogo.png';
import reactLogo from './images/logo512.png';
import htmlLogo from './images/html logo.png';
import cssLogo from './images/css.png';
import vscodeLogo from './images/vscode.jpeg';
import gitLogo from './images/gitlogo.png';

function About() {
  return (
    <section id="about" className="about-section">
      <h1><strong>About Me</strong></h1>

      <div className="about-container">
        <div className="about-image">
          <img src={profilePic} className="about-pic" alt="Zaid Alwash" />
        </div>

        <div className="about-text">
          <p>Hi, I’m <strong>Zaid Alwash</strong>, a Computer Science student passionate about learning and exploring technology. I enjoy solving problems and building small projects to improve my skills. I’m currently learning <strong>web development</strong> and experimenting with <strong>HTML, CSS, JavaScript, and React.js</strong>, while continuing to strengthen my foundation in <strong>Python</strong>. I’m excited to grow as a developer, learn new technologies, and work on projects that make an impact.</p>
 
          <p><strong>Outside of coding, I enjoy:</strong></p>
          <ul>
            <li>Experimenting with new programming projects 🖥️</li>
            <li>Exploring creative ideas for web apps 💡</li>
            <li>Playing games and solving puzzles 🎮</li>
          </ul>


          <p><strong>Skills:</strong></p>
<ul>
  <li className="skills">
    <img src={pythonLogo} alt="Python" className="skill-logo" /> Python
  </li>
  <li className="skills">
    <img src={jsLogo} alt="JavaScript" className="skill-logo" /> JavaScript
  </li>
  <li className="skills">
    <img src={htmlLogo} alt="HTML" className="skill-logo" /> HTML
  </li>
  <li className="skills">
    <img src={cssLogo} alt="CSS" className="skill-logo" /> CSS
  </li>
  <li className="skills">
    <img src={reactLogo} alt="React" className="skill-logo" /> React.js
  </li>
  <li className="skills">
    <img src={vscodeLogo} alt="VS Code" className="skill-logo" /> VS Code
  </li>
  <li className="skills">
    <img src={gitLogo} alt="Git" className="skill-logo" /> Git
  </li>
</ul>

        </div>
      </div>
    </section>
  );
}

export default About;
