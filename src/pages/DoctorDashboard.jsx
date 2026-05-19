import { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import { getDoctorAppointments, updateAppointmentStatus } from '../api';
import './Appointments.css';

const DoctorDashboard = () => {
  const [appointments, setAppointments] = useState([]);
  const doctor = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    if (doctor?.doctorId) {
      getDoctorAppointments(doctor.doctorId).then(setAppointments);
    }
  }, [doctor?.doctorId]);

  const handleStatusChange = async (id, status) => {
    await updateAppointmentStatus(id, status, status === 'cancelled' ? 'doctor' : '');
    setAppointments((items) =>
      items.map((appointment) =>
        appointment.id === id
          ? { ...appointment, status, cancelledBy: status === 'cancelled' ? 'doctor' : '' }
          : appointment
      )
    );
  };

  return (
    <div className="appointments">
      <Sidebar />
      <div className="main-content">
        <h1>Doctor Appointments</h1>
        {doctor && (
          <div className="appointment-card admin-section">
            <p>Name: {doctor.name}</p>
            <p>Email: {doctor.email}</p>
            {doctor.dob && <p>Date of Birth: {doctor.dob}</p>}
            {doctor.phone && <p>Phone: {doctor.phone}</p>}
            {doctor.specialization && <p>Specialization: {doctor.specialization}</p>}
            {doctor.experience && <p>Experience: {doctor.experience}</p>}
            {doctor.qualification && <p>Qualification: {doctor.qualification}</p>}
            {doctor.bio && <p>Bio: {doctor.bio}</p>}
            <p>Doctor ID: {doctor.doctorId}</p>
          </div>
        )}
        <div className="appointment-list">
          {appointments.length === 0 && <p className="empty-state">No appointments yet.</p>}
          {appointments.map((appointment) => (
            <div key={appointment.id} className="appointment-card">
              <p>User ID: {appointment.userId}</p>
              <p>Date: {appointment.date}</p>
              <p>Time: {appointment.time}</p>
              <p>Mode: {appointment.mode}</p>
              <p>Status: <span className={`status ${appointment.status}`}>{appointment.status}</span></p>
              {appointment.cancelledBy && <p>Updated by: {appointment.cancelledBy}</p>}
              <p>Notes: {appointment.notes || 'No notes'}</p>
              {appointment.status !== 'cancelled' && appointment.status !== 'completed' && (
                <div className="appointment-actions">
                  <button onClick={() => handleStatusChange(appointment.id, 'completed')}>Complete</button>
                  <button onClick={() => handleStatusChange(appointment.id, 'cancelled')}>Cancel</button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;
