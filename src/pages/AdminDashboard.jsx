import { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import { getAllAppointments, getCounsellorName, getCounsellors, updateAppointmentStatus, updateDoctorAvailability } from '../api';
import './Appointments.css';

const AdminDashboard = () => {
  const [appointments, setAppointments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const admin = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    getCounsellors().then(setDoctors);
    getAllAppointments().then(setAppointments);
  }, []);

  const handleCancel = async (id) => {
    await updateAppointmentStatus(id, 'cancelled', 'admin');
    setAppointments((items) =>
      items.map((appointment) =>
        appointment.id === id ? { ...appointment, status: 'cancelled', cancelledBy: 'admin' } : appointment
      )
    );
  };

  const handleAvailability = async (doctorId, available) => {
    await updateDoctorAvailability(doctorId, available);
    setDoctors((items) =>
      items.map((doctor) => (doctor.id === doctorId ? { ...doctor, available } : doctor))
    );
  };

  return (
    <div className="appointments">
      <Sidebar />
      <div className="main-content">
        <h1>Admin Panel</h1>

        {admin && (
          <section className="admin-section">
            <h2>Admin Profile</h2>
            <div className="appointment-card">
              <p>Name: {admin.name}</p>
              <p>Email: {admin.email}</p>
              {admin.dob && <p>Date of Birth: {admin.dob}</p>}
              {admin.phone && <p>Phone: {admin.phone}</p>}
              {admin.department && <p>Department: {admin.department}</p>}
              {admin.address && <p>Address: {admin.address}</p>}
            </div>
          </section>
        )}

        <section className="admin-section">
          <h2>Doctor Availability</h2>
          <div className="appointment-list">
            {doctors.map((doctor) => (
              <div key={doctor.id} className="appointment-card doctor-row">
                <div>
                  <h3>{doctor.name}</h3>
                  <p>{doctor.specialization}</p>
                  <p>Status: <span className={`status ${doctor.available ? 'completed' : 'cancelled'}`}>
                    {doctor.available ? 'available' : 'unavailable'}
                  </span></p>
                </div>
                <button onClick={() => handleAvailability(doctor.id, !doctor.available)}>
                  Mark {doctor.available ? 'Unavailable' : 'Available'}
                </button>
              </div>
            ))}
          </div>
        </section>

        <section className="admin-section">
          <h2>All Appointments</h2>
          <div className="appointment-list">
            {appointments.length === 0 && <p className="empty-state">No appointments yet.</p>}
            {appointments.map((appointment) => (
              <div key={appointment.id} className="appointment-card">
                <p>User ID: {appointment.userId}</p>
                <p>Doctor: {getCounsellorName(appointment.counsellorId)}</p>
                <p>Date: {appointment.date}</p>
                <p>Time: {appointment.time}</p>
                <p>Mode: {appointment.mode}</p>
                <p>Status: <span className={`status ${appointment.status}`}>{appointment.status}</span></p>
                {appointment.cancelledBy && <p>Updated by: {appointment.cancelledBy}</p>}
                <p>Notes: {appointment.notes || 'No notes'}</p>
                {appointment.status !== 'cancelled' && appointment.status !== 'completed' && (
                  <button onClick={() => handleCancel(appointment.id)}>Cancel Appointment</button>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default AdminDashboard;
