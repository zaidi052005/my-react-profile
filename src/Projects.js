
import './App.css';

function Projects() {
  return (
    <div className='pro'>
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
export default Projects;