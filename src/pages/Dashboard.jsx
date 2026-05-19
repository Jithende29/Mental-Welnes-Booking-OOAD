import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { getAppointments } from '../api';
import './Dashboard.css';

const getStoredUser = () => JSON.parse(localStorage.getItem('user'));

const Dashboard = () => {
  const [user] = useState(getStoredUser);
  const [stats, setStats] = useState({ total: 0, completed: 0, pending: 0 });

  useEffect(() => {
    if (user) {
      getAppointments(user.id)
        .then((appointments) => {
          const total = appointments.length;
          const completed = appointments.filter(a => a.status === 'completed').length;
          const pending = appointments.filter(a => a.status === 'pending').length;
          setStats({ total, completed, pending });
        });
    }
  }, [user]);

  if (!user) return <div>Please login</div>;

  return (
    <div className="dashboard">
      <Sidebar />
      <div className="main-content">
        <h1>Hey {user.name.split(' ')[0]}</h1>
        <div className="dashboard-actions">
          <Link to="/book-session">Book Appointment</Link>
          <Link to="/appointments">View Appointments</Link>
          <Link to="/counsellors">View Doctors</Link>
        </div>
        <div className="stats">
          <div className="stat-card">
            <h3>Total Sessions</h3>
            <p>{stats.total}</p>
          </div>
          <div className="stat-card">
            <h3>Completed Sessions</h3>
            <p>{stats.completed}</p>
          </div>
          <div className="stat-card">
            <h3>Pending Sessions</h3>
            <p>{stats.pending}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
