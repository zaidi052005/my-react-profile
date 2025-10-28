import { useNavigate } from 'react-router-dom';
import "./App.css";

function Example({ darkMode, toggleDarkMode }) {
  const navigate = useNavigate();

  return (
    <div>
      {/* Navigation buttons */}
      <div>
        <button className="button" onClick={() => navigate('/')}>Home</button>
        <button className="button" onClick={() => navigate('/about')}>About</button>
        <button className="button" onClick={() => navigate('/projects')}>Projects</button>
        <button className="button" onClick={() => navigate('/resume')}>Resume</button>
      </div>

      {/* Dark Mode toggle */}
      <div className='zaid'>
        <button onClick={toggleDarkMode}>
          {darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        </button>
      </div>
    </div>
  );
}

export default Example;
