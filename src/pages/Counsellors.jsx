import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { getCounsellors } from '../api';
import './Counsellors.css';

const Counsellors = () => {
  const [counsellors, setCounsellors] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    getCounsellors().then(setCounsellors);
  }, []);

  const handleBook = (counsellor) => {
    navigate('/book-session', { state: { counsellor } });
  };

  return (
    <div className="counsellors">
      <Sidebar />
      <div className="main-content">
        <h1>Our Counsellors</h1>
        <div className="counsellor-list">
          {counsellors.map(c => (
            <div key={c.id} className="counsellor-card">
              <h3>{c.name}</h3>
              <p>Specialization: {c.specialization}</p>
              <p>Experience: {c.experience}</p>
              <p>Status: {c.available ? 'Available' : 'Unavailable'}</p>
              <button onClick={() => handleBook(c)} disabled={!c.available}>Book Session</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Counsellors;
