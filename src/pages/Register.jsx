import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { registerUser } from '../api';
import './Register.css';

const Register = () => {
  const [form, setForm] = useState({
    role: 'user',
    name: '',
    email: '',
    phone: '',
    dob: '',
    address: '',
    specialization: '',
    experience: '',
    qualification: '',
    bio: '',
    department: '',
    password: '',
    confirmPassword: ''
  });
  const navigate = useNavigate();

  const roleDestinations = {
    doctor: '/doctor',
    admin: '/admin',
    user: '/dashboard'
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      alert('Passwords do not match');
      return;
    }
    const data = await registerUser({
      role: form.role,
      name: form.name,
      email: form.email,
      phone: form.phone,
      dob: form.dob,
      address: form.address,
      specialization: form.specialization,
      experience: form.experience,
      qualification: form.qualification,
      bio: form.bio,
      department: form.department,
      password: form.password
    });

    if (data.success) {
      localStorage.setItem('user', JSON.stringify(data.user));
      navigate(roleDestinations[data.user.role] || '/dashboard');
    } else {
      alert(data.message);
    }
  };

  return (
    <div className="register-container">
      <div className="register-banner">
        <h2>Start Your Wellness Journey</h2>
        <p>Professional counselling at your fingertips.</p>
      </div>
      <div className="register-card">
        <h1>Create Account</h1>
        <form onSubmit={handleRegister}>
          <select name="role" value={form.role} onChange={handleChange}>
            <option value="user">User Account</option>
            <option value="doctor">Doctor Account</option>
            <option value="admin">Admin Account</option>
          </select>
          <input name="name" placeholder="Full Name" value={form.name} onChange={handleChange} required />
          <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
          <input name="phone" placeholder="Phone Number" value={form.phone} onChange={handleChange} required />
          <input name="dob" type="date" value={form.dob} onChange={handleChange} required />
          {form.role !== 'doctor' && (
            <input name="address" placeholder="Address" value={form.address} onChange={handleChange} required />
          )}
          {form.role === 'doctor' && (
            <>
              <input name="specialization" placeholder="Specialization" value={form.specialization} onChange={handleChange} required />
              <input name="experience" type="number" min="0" placeholder="Experience in years" value={form.experience} onChange={handleChange} required />
              <input name="qualification" placeholder="Qualification" value={form.qualification} onChange={handleChange} required />
              <textarea name="bio" placeholder="Bio" value={form.bio} onChange={handleChange} required />
            </>
          )}
          {form.role === 'admin' && (
            <input name="department" placeholder="Department / Role" value={form.department} onChange={handleChange} required />
          )}
          <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} required />
          <input name="confirmPassword" type="password" placeholder="Confirm Password" value={form.confirmPassword} onChange={handleChange} required />
          <button type="submit">Register</button>
        </form>
        <p>Already have an account? <Link to="/login">Login here</Link></p>
      </div>
    </div>
  );
};

export default Register;
