import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <header className="nav">
      <div className="nav__brand"><Link to="/">Event Portal</Link></div>
      <nav className="nav__links">
        <Link to="/">Events</Link>
        {user?.role === 'admin' && <Link to="/admin/events/new">Create Event</Link>}
      </nav>
      <div className="nav__auth">
        {user ? (
          <>
            <span className="nav__user">{user.name} ({user.role})</span>
            <button onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/signup">Sign Up</Link>
          </>
        )}
      </div>
    </header>
  );
}


