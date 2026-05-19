import { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { bookSession, getAllAppointments, getCounsellorName, getCounsellors, isSlotUnavailable } from '../api';
import './BookSession.css';

const BookSession = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const counsellor = location.state?.counsellor;
  const [form, setForm] = useState({
    counsellorId: counsellor?.id || '',
    date: '',
    time: '',
    mode: 'online',
    notes: ''
  });
  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    getCounsellors().then(setDoctors);
    getAllAppointments().then(setAppointments);
  }, []);

  const selectedDoctor = useMemo(
    () => doctors.find((doctor) => Number(doctor.id) === Number(form.counsellorId)),
    [doctors, form.counsellorId]
  );

  const slotUnavailable =
    form.counsellorId && form.date && form.time
      ? isSlotUnavailable(appointments, form.counsellorId, form.date, form.time)
      : false;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleBook = async (e) => {
    e.preventDefault();
    const user = JSON.parse(localStorage.getItem('user'));

    if (!user) {
      alert('Please login before booking a session');
      navigate('/login');
      return;
    }

    if (!selectedDoctor?.available) {
      alert('Doctor is not available right now');
      return;
    }

    if (slotUnavailable) {
      alert('This slot is unavailable. Please choose another time.');
      return;
    }

    const data = await bookSession({ ...form, userId: user.id });

    if (data.success) {
      alert('Session booked successfully');
      navigate('/appointments');
    } else {
      alert(data.message || 'Error booking session');
    }
  };

  return (
    <div className="book-session">
      <Sidebar />
      <div className="main-content">
        <h1>Book Counselling Session</h1>
        <div className="book-container">
          <form onSubmit={handleBook} className="book-form">
            <select name="counsellorId" value={form.counsellorId} onChange={handleChange} required>
              <option value="">Select Doctor</option>
              {doctors.map((doctor) => (
                <option key={doctor.id} value={doctor.id}>
                  {doctor.name} {doctor.available ? '' : '(Unavailable)'}
                </option>
              ))}
            </select>
            <input name="date" type="date" value={form.date} onChange={handleChange} required />
            <input name="time" type="time" value={form.time} onChange={handleChange} required />
            <select name="mode" value={form.mode} onChange={handleChange}>
              <option value="online">Online</option>
              <option value="offline">Offline</option>
            </select>
            <textarea name="notes" placeholder="Notes" value={form.notes} onChange={handleChange}></textarea>
            {selectedDoctor && !selectedDoctor.available && (
              <p className="booking-warning">Doctor is currently unavailable.</p>
            )}
            {slotUnavailable && (
              <p className="booking-warning">Slot unavailable. Please select another time.</p>
            )}
            <button type="submit" disabled={!selectedDoctor?.available || slotUnavailable}>Book Session</button>
          </form>
          <div className="summary-card">
            <h3>Session Summary</h3>
            <p>Doctor: {form.counsellorId ? getCounsellorName(form.counsellorId) : 'Not selected'}</p>
            <p>Date: {form.date}</p>
            <p>Time: {form.time}</p>
            <p>Mode: {form.mode}</p>
            <p>Availability: {selectedDoctor?.available ? 'Available' : 'Unavailable'}</p>
            <p>Notes: {form.notes}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookSession;
