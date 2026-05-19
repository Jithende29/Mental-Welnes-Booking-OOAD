import { useState } from 'react';
import Sidebar from '../components/Sidebar';
import { updateUser } from '../api';
import './Profile.css';

const getStoredUser = () => JSON.parse(localStorage.getItem('user'));

const Profile = () => {
  const [user, setUser] = useState(getStoredUser);
  const [editMode, setEditMode] = useState(false);
  const [form, setForm] = useState(() => ({
    name: '',
    email: '',
    phone: '',
    address: '',
    ...getStoredUser(),
    password: ''
  }));

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const data = await updateUser(user.id, form);

    if (data.success) {
      const nextUser = { ...user, ...form };
      delete nextUser.password;
      setUser(nextUser);
      localStorage.setItem('user', JSON.stringify(nextUser));
      setEditMode(false);
    }
  };

  if (!user) return <div>Please login</div>;

  return (
    <div className="profile">
      <Sidebar />
      <div className="main-content">
        <h1>User Profile</h1>
        <div className="profile-card">
          <div className="profile-image">
            <img src="https://via.placeholder.com/100" alt="Profile" />
          </div>
          {!editMode ? (
            <div className="profile-info">
              <p><strong>Name:</strong> {user.name}</p>
              <p><strong>Email:</strong> {user.email}</p>
              <p><strong>Phone:</strong> {user.phone}</p>
              <p><strong>Address:</strong> {user.address}</p>
              <button onClick={() => setEditMode(true)}>Edit Profile</button>
            </div>
          ) : (
            <form onSubmit={handleSave} className="edit-form">
              <input name="name" value={form.name} onChange={handleChange} placeholder="Name" required />
              <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="Email" required />
              <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone" required />
              <input name="address" value={form.address} onChange={handleChange} placeholder="Address" required />
              <input name="password" type="password" value={form.password} onChange={handleChange} placeholder="New Password (leave blank to keep)" />
              <button type="submit">Save</button>
              <button type="button" onClick={() => setEditMode(false)}>Cancel</button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
