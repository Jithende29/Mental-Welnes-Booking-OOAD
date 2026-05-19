const API_BASE_URL = 'http://localhost:5000/api';

const doctors = [
  { id: 1, name: 'Dr Shreya Karthik', specialization: 'Anxiety Disorders', experience: '5 years', available: true },
  { id: 2, name: 'Dr Sai Krishna', specialization: 'Depression', experience: '7 years', available: true },
  { id: 3, name: 'Dr Suresh Ramakrishnan', specialization: 'Stress Management', experience: '10 years', available: true },
  { id: 4, name: 'Dr Suriya Sivakumar', specialization: 'Relationship Counselling', experience: '8 years', available: true }
];

const activeStatuses = ['pending', 'confirmed'];

const removeLegacyDemoData = () => {
  const appointments = localStorage.getItem('demoAppointments');
  const users = localStorage.getItem('demoUsers');

  if (appointments?.includes('First session') || appointments?.includes('Follow up')) {
    localStorage.removeItem('demoAppointments');
  }

  if (users?.includes('user@gmail.com') && users?.includes('John Doe')) {
    localStorage.removeItem('demoUsers');
  }
};

removeLegacyDemoData();

const readStorage = (key, fallback) => {
  const saved = localStorage.getItem(key);
  if (!saved) {
    localStorage.setItem(key, JSON.stringify(fallback));
    return fallback;
  }

  try {
    return JSON.parse(saved);
  } catch {
    localStorage.setItem(key, JSON.stringify(fallback));
    return fallback;
  }
};

const writeStorage = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
  return value;
};

const getStoredAppointments = () => readStorage('demoAppointments', []);
const getStoredDoctors = () => readStorage('demoDoctors', doctors);
const getStoredUsers = () => readStorage('demoUsers', []);
const getStoredAdmins = () => readStorage('demoAdmins', []);

const apiRequest = async (path, options = {}) => {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 1000);

  try {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      signal: controller.signal
    });

    if (!response.ok) {
      throw new Error('Server returned an error');
    }

    return await response.json();
  } finally {
    window.clearTimeout(timeoutId);
  }
};

const tryServer = async (path, options, fallback) => {
  try {
    return await apiRequest(path, options);
  } catch {
    return fallback();
  }
};

const normalizeUserLogin = ({ email, role, doctorId }) => {
  if (role === 'admin') {
    const admin = getStoredAdmins().find((item) => item.email.toLowerCase() === email.toLowerCase());
    return admin || { id: 'admin', name: email || 'Admin', email, role: 'admin' };
  }

  if (role === 'doctor') {
    const doctor = getStoredDoctors().find((item) => item.id === Number(doctorId)) || getStoredDoctors()[0];
    return {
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
    };
  }

  const users = getStoredUsers();
  const existing = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
  if (existing) {
    return { ...existing, role: 'user' };
  }

  const newUser = {
    id: users.length ? Math.max(...users.map((u) => Number(u.id))) + 1 : 1,
    name: email.split('@')[0] || 'User',
    email,
    phone: '',
    address: '',
    role: 'user'
  };

  writeStorage('demoUsers', [...users, newUser]);
  return newUser;
};

export const loginUser = (email, password, role = 'user', doctorId = '') =>
  tryServer(
    '/login',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, role, doctorId })
    },
    () => ({ success: true, user: normalizeUserLogin({ email, role, doctorId }) })
  );

export const registerUser = (form) =>
  tryServer(
    '/register',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    },
    () => {
      const admins = getStoredAdmins();
      const doctorsList = getStoredDoctors();
      const users = getStoredUsers();
      const existing =
        users.find((u) => u.email.toLowerCase() === form.email.toLowerCase()) ||
        admins.find((admin) => admin.email.toLowerCase() === form.email.toLowerCase()) ||
        doctorsList.find((doctor) => doctor.email?.toLowerCase() === form.email.toLowerCase());

      if (existing) {
        return { success: false, message: 'Email already exists' };
      }

      if (form.role === 'doctor') {
        const newDoctor = {
          id: doctorsList.length ? Math.max(...doctorsList.map((doctor) => Number(doctor.id))) + 1 : 1,
          name: form.name,
          email: form.email,
          phone: form.phone,
          dob: form.dob,
          specialization: form.specialization,
          experience: `${form.experience} years`,
          experienceYears: Number(form.experience),
          qualification: form.qualification,
          bio: form.bio,
          available: true
        };

        writeStorage('demoDoctors', [...doctorsList, newDoctor]);
        return {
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
        };
      }

      if (form.role === 'admin') {
        const newAdmin = {
          id: admins.length ? Math.max(...admins.map((admin) => Number(admin.id))) + 1 : 1,
          name: form.name,
          email: form.email,
          phone: form.phone,
          dob: form.dob,
          address: form.address,
          department: form.department,
          password: form.password,
          role: 'admin'
        };

        writeStorage('demoAdmins', [...admins, newAdmin]);
        return { success: true, user: newAdmin };
      }

      const newUser = {
        id: users.length ? Math.max(...users.map((u) => Number(u.id))) + 1 : 1,
        ...form,
        role: 'user'
      };

      writeStorage('demoUsers', [...users, newUser]);
      return { success: true, user: newUser };
    }
  );

export const getCounsellors = () =>
  tryServer('/counsellors', undefined, getStoredDoctors);

export const bookSession = (session) =>
  tryServer(
    '/book-session',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(session)
    },
    () => {
      const appointments = getStoredAppointments();
      const doctor = getStoredDoctors().find((item) => item.id === Number(session.counsellorId));
      const slotTaken = appointments.some(
        (appointment) =>
          Number(appointment.counsellorId) === Number(session.counsellorId) &&
          appointment.date === session.date &&
          appointment.time === session.time &&
          activeStatuses.includes(appointment.status)
      );

      if (!doctor?.available) {
        return { success: false, message: 'Doctor is not available right now' };
      }

      if (slotTaken) {
        return { success: false, message: 'This slot is unavailable' };
      }

      const appointment = {
        id: appointments.length ? Math.max(...appointments.map((a) => Number(a.id))) + 1 : 1,
        ...session,
        userId: Number(session.userId),
        counsellorId: Number(session.counsellorId),
        status: 'pending',
        cancelledBy: ''
      };

      writeStorage('demoAppointments', [...appointments, appointment]);
      return { success: true, appointment };
    }
  );

export const getAppointments = (userId) =>
  tryServer(`/appointments/${userId}`, undefined, () =>
    getStoredAppointments().filter((appointment) => Number(appointment.userId) === Number(userId))
  );

export const getAllAppointments = () =>
  tryServer('/appointments', undefined, getStoredAppointments);

export const getDoctorAppointments = (doctorId) =>
  tryServer(`/doctor/${doctorId}/appointments`, undefined, () =>
    getStoredAppointments().filter((appointment) => Number(appointment.counsellorId) === Number(doctorId))
  );

export const updateAppointmentStatus = (id, status, cancelledBy = '') =>
  tryServer(
    `/appointments/${id}`,
    {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status, cancelledBy })
    },
    () => {
      const appointments = getStoredAppointments();
      const nextAppointments = appointments.map((appointment) =>
        Number(appointment.id) === Number(id) ? { ...appointment, status, cancelledBy } : appointment
      );

      writeStorage('demoAppointments', nextAppointments);
      return { success: true };
    }
  );

export const updateDoctorAvailability = (doctorId, available) =>
  tryServer(
    `/doctors/${doctorId}/availability`,
    {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ available })
    },
    () => {
      const nextDoctors = getStoredDoctors().map((doctor) =>
        Number(doctor.id) === Number(doctorId) ? { ...doctor, available } : doctor
      );

      writeStorage('demoDoctors', nextDoctors);
      return { success: true };
    }
  );

export const updateUser = (id, form) =>
  tryServer(
    `/user/${id}`,
    {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    },
    () => {
      const users = getStoredUsers();
      const nextUsers = users.map((user) =>
        Number(user.id) === Number(id)
          ? { ...user, ...form, password: form.password || user.password, role: 'user' }
          : user
      );

      writeStorage('demoUsers', nextUsers);
      return { success: true };
    }
  );

export const isSlotUnavailable = (appointments, counsellorId, date, time) =>
  appointments.some(
    (appointment) =>
      Number(appointment.counsellorId) === Number(counsellorId) &&
      appointment.date === date &&
      appointment.time === time &&
      activeStatuses.includes(appointment.status)
  );

export const getCounsellorName = (id) => {
  const doctor = getStoredDoctors().find((item) => item.id === Number(id)) || doctors.find((item) => item.id === Number(id));
  return doctor?.name || 'Selected doctor';
};
