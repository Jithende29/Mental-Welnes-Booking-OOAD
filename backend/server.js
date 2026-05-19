const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;
const activeStatuses = ['pending', 'confirmed'];

app.use(cors());
app.use(express.json());

let users = [];
let admins = [];

let doctors = [
  { id: 1, name: 'Dr Shreya Karthik', specialization: 'Anxiety Disorders', experience: '5 years', available: true },
  { id: 2, name: 'Dr Sai Krishna', specialization: 'Depression', experience: '7 years', available: true },
  { id: 3, name: 'Dr Suresh Ramakrishnan', specialization: 'Stress Management', experience: '10 years', available: true },
  { id: 4, name: 'Dr Suriya Sivakumar', specialization: 'Relationship Counselling', experience: '8 years', available: true }
];

let appointments = [];

const nextId = (items) => (items.length ? Math.max(...items.map((item) => Number(item.id))) + 1 : 1);

app.post('/api/login', (req, res) => {
  const { email = '', role = 'user', doctorId } = req.body;

  if (role === 'admin') {
    const admin = admins.find((item) => item.email.toLowerCase() === email.toLowerCase());
    return res.json({ success: true, user: admin || { id: 'admin', name: email || 'Admin', email, role: 'admin' } });
  }

  if (role === 'doctor') {
    const doctor = doctors.find((item) => item.id === Number(doctorId)) || doctors[0];
    return res.json({
      success: true,
      user: {
        id: `doctor-${doctor.id}`,
        name: doctor.name,
        email: doctor.email || email,
        phone: doctor.phone,
        dob: doctor.dob,
        specialization: doctor.specialization,
        experience: doctor.experience,
        qualification: doctor.qualification,
        bio: doctor.bio,
        role: 'doctor',
        doctorId: doctor.id
      }
    });
  }

  const existing = users.find((user) => user.email.toLowerCase() === email.toLowerCase());
  if (existing) {
    return res.json({ success: true, user: { ...existing, role: 'user' } });
  }

  const newUser = {
    id: nextId(users),
    name: email.split('@')[0] || 'User',
    email,
    phone: '',
    address: '',
    role: 'user'
  };
  users.push(newUser);
  res.json({ success: true, user: newUser });
});

app.post('/api/register', (req, res) => {
  const {
    role = 'user',
    name,
    email,
    phone,
    address,
    dob,
    password,
    specialization,
    experience,
    qualification,
    bio,
    department
  } = req.body;
  const existing =
    users.find((user) => user.email.toLowerCase() === email.toLowerCase()) ||
    admins.find((admin) => admin.email.toLowerCase() === email.toLowerCase()) ||
    doctors.find((doctor) => doctor.email?.toLowerCase() === email.toLowerCase());

  if (existing) {
    return res.json({ success: false, message: 'Email already exists' });
  }

  if (role === 'doctor') {
    const newDoctor = {
      id: nextId(doctors),
      name,
      email,
      phone,
      dob,
      specialization,
      experience: `${experience} years`,
      experienceYears: Number(experience),
      qualification,
      bio,
      available: true
    };

    doctors.push(newDoctor);
    return res.json({
      success: true,
      user: {
        id: `doctor-${newDoctor.id}`,
        name: newDoctor.name,
        email: newDoctor.email,
        phone: newDoctor.phone,
        dob: newDoctor.dob,
        specialization: newDoctor.specialization,
        experience: newDoctor.experience,
        qualification: newDoctor.qualification,
        bio: newDoctor.bio,
        role: 'doctor',
        doctorId: newDoctor.id
      }
    });
  }

  if (role === 'admin') {
    const newAdmin = {
      id: nextId(admins),
      name,
      email,
      phone,
      dob,
      address,
      department,
      password,
      role: 'admin'
    };

    admins.push(newAdmin);
    return res.json({ success: true, user: newAdmin });
  }

  const newUser = { id: nextId(users), name, email, phone, address, password, role: 'user' };
  users.push(newUser);
  res.json({ success: true, user: newUser });
});

app.get('/api/counsellors', (req, res) => {
  res.json(doctors);
});

app.post('/api/book-session', (req, res) => {
  const { userId, counsellorId, date, time, mode, notes } = req.body;
  const doctor = doctors.find((item) => item.id === Number(counsellorId));
  const slotTaken = appointments.some(
    (appointment) =>
      Number(appointment.counsellorId) === Number(counsellorId) &&
      appointment.date === date &&
      appointment.time === time &&
      activeStatuses.includes(appointment.status)
  );

  if (!doctor || !doctor.available) {
    return res.json({ success: false, message: 'Doctor is not available right now' });
  }

  if (slotTaken) {
    return res.json({ success: false, message: 'This slot is unavailable' });
  }

  const newAppointment = {
    id: nextId(appointments),
    userId: Number(userId),
    counsellorId: Number(counsellorId),
    date,
    time,
    mode,
    notes,
    status: 'pending',
    cancelledBy: ''
  };
  appointments.push(newAppointment);
  res.json({ success: true, appointment: newAppointment });
});

app.get('/api/appointments', (req, res) => {
  res.json(appointments);
});

app.get('/api/appointments/:userId', (req, res) => {
  const userId = Number(req.params.userId);
  res.json(appointments.filter((appointment) => Number(appointment.userId) === userId));
});

app.get('/api/doctor/:doctorId/appointments', (req, res) => {
  const doctorId = Number(req.params.doctorId);
  res.json(appointments.filter((appointment) => Number(appointment.counsellorId) === doctorId));
});

app.put('/api/appointments/:id', (req, res) => {
  const id = Number(req.params.id);
  const { status, cancelledBy = '' } = req.body;
  const appointment = appointments.find((item) => Number(item.id) === id);

  if (!appointment) {
    return res.json({ success: false });
  }

  appointment.status = status;
  appointment.cancelledBy = cancelledBy;
  res.json({ success: true });
});

app.put('/api/doctors/:id/availability', (req, res) => {
  const id = Number(req.params.id);
  const { available } = req.body;
  const doctor = doctors.find((item) => Number(item.id) === id);

  if (!doctor) {
    return res.json({ success: false });
  }

  doctor.available = Boolean(available);
  res.json({ success: true });
});

app.get('/api/user/:id', (req, res) => {
  const id = Number(req.params.id);
  res.json(users.find((user) => Number(user.id) === id));
});

app.put('/api/user/:id', (req, res) => {
  const id = Number(req.params.id);
  const { name, email, phone, address, password } = req.body;
  const user = users.find((item) => Number(item.id) === id);

  if (!user) {
    return res.json({ success: false });
  }

  user.name = name;
  user.email = email;
  user.phone = phone;
  user.address = address;
  if (password) user.password = password;
  res.json({ success: true });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
