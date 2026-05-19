import { Link } from 'react-router-dom';
import './Sidebar.css';

const Sidebar = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  const role = user?.role || 'user';

  return (
    <div className="sidebar">
      <h2>Mental Wellness</h2>
      <nav>
        {role === 'admin' && <Link to="/admin">Admin Panel</Link>}
        {role === 'doctor' && <Link to="/doctor">Doctor Appointments</Link>}
        {role === 'user' && (
          <>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/counsellors">Counsellors</Link>
            <Link to="/book-session">Book Session</Link>
            <Link to="/appointments">Appointments</Link>
            <Link to="/profile">Profile</Link>
            <Link to="/about">About & Support</Link>
          </>
        )}
        <Link to="/login">Logout</Link>
      </nav>
    </div>
  );
};

export default Sidebar;
