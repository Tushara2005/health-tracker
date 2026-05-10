import { useNavigate } from 'react-router-dom';
import '../App.css';

function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };

  return (
    <div className="navbar">
      <h1>💚 Health Tracker</h1>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}

export default Navbar;