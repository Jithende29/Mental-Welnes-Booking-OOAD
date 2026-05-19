import { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import { getAppointments, getCounsellorName, updateAppointmentStatus } from '../api';
import './Appointments.css';

const Appointments = () => {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (user) {
      getAppointments(user.id).then(setAppointments);
    }
  }, []);

  const handleStatusChange = async (id, status) => {
    await updateAppointmentStatus(id, status, 'user');
    setAppointments(appointments.map(a => a.id === id ? { ...a, status, cancelledBy: 'user' } : a));
  };

  return (
    <div className="appointments">
      <Sidebar />
      <div className="main-content">
        <h1>My Appointments</h1>
        <div className="appointment-list">
          {appointments.map(a => (
            <div key={a.id} className="appointment-card">
              <p>Doctor: {getCounsellorName(a.counsellorId)}</p>
              <p>Date: {a.date}</p>
              <p>Time: {a.time}</p>
              <p>Mode: {a.mode}</p>
              <p>Status: <span className={`status ${a.status}`}>{a.status}</span></p>
              {a.cancelledBy && <p>Updated by: {a.cancelledBy}</p>}
              <p>Notes: {a.notes}</p>
              {a.status === 'pending' && (
                <div>
                  <button onClick={() => handleStatusChange(a.id, 'cancelled')}>Cancel</button>
                  <button>Reschedule</button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Appointments;
