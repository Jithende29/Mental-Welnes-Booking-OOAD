import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getCounsellors, loginUser } from '../api';
import './Login.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user');
  const [doctorId, setDoctorId] = useState('');
  const [doctors, setDoctors] = useState([]);
  const [remember, setRemember] = useState(false);
  const navigate = useNavigate();

  const roleDestinations = {
    doctor: '/doctor',
    admin: '/admin',
    user: '/dashboard'
  };

  useEffect(() => {
    getCounsellors().then((items) => {
      setDoctors(items);
      setDoctorId(String(items[0]?.id || ''));
    });
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    const data = await loginUser(email, password, role, doctorId);

    if (data.success) {
      localStorage.setItem('user', JSON.stringify(data.user));
      navigate(roleDestinations[data.user.role] || '/dashboard');
    } else {
      alert(data.message);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>Welcome Back</h1>
        <p>Login as a user, doctor, or admin with your own credentials.</p>
        <form onSubmit={handleLogin}>
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="user">User Login</option>
            <option value="doctor">Doctor Login</option>
            <option value="admin">Admin Login</option>
          </select>
          {role === 'doctor' && (
            <select value={doctorId} onChange={(e) => setDoctorId(e.target.value)} required>
              {doctors.map((doctor) => (
                <option key={doctor.id} value={doctor.id}>{doctor.name}</option>
              ))}
            </select>
          )}
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <label>
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
            />
            Remember me
          </label>
          <button type="submit">Login</button>
        </form>
        <p>Don't have an account? <Link to="/register">Register here</Link></p>
      </div>
    </div>
  );
};

export default Login;
