// // src/Register.jsx
// import React, { useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { useAuth } from './context/AuthContext';

// const Register = () => {
//   const { register } = useAuth();
//   const navigate = useNavigate();
//   const [form, setForm] = useState({
//     username: '',
//     email: '',
//     password: '',
//     confirmPassword: '',
//     phone_number: '',
//     first_name: '',
//     last_name: '',
//     national_id: '',
//     role: 'customer,deliveryperson',
//   });
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');
//   const [success, setSuccess] = useState('');

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError('');
//     setSuccess('');

//     if (form.password !== form.confirmPassword) {
//       setError('Passwords do not match');
//       return;
//     }

//     setLoading(true);
//     const payload = {
//       username: form.username,
//       email: form.email,
//       password: form.password,
//       phone_number: form.phone_number,
//       first_name: form.first_name,
//       last_name: form.last_name,
//       national_id: form.national_id,
//       role: form.role,
//     };
//     const result = await register(payload);
//     setLoading(false);

//     if (result.success) {
//       setSuccess(result.message);
//       setTimeout(() => navigate('/login'), 1500);
//     } else {
//       setError(result.error || 'Registration failed');
//     }
//   };

//   const inputClass =
//     'w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-300 focus:border-teal-400 outline-none transition';

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-navy-900 via-teal-900 to-teal-700 px-4 py-10 relative overflow-hidden">
//       <div className="absolute inset-0 opacity-10">
//         <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-teal-400 blur-3xl"></div>
//         <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-copper-400 blur-3xl"></div>
//       </div>

//       <div className="relative w-full max-w-lg">
//         <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-10">
//           <div className="text-center mb-8">
//             <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-teal-600 to-navy-800 flex items-center justify-center text-white text-2xl shadow-lg">
//               <i className="bi bi-droplet-half"></i>
//             </div>
//             <h1 className="mt-4 font-display text-2xl font-bold text-navy-900">Create Account</h1>
//             <p className="text-sm text-gray-500 mt-1">Join KBFixtures today</p>
//           </div>

//           {error && (
//             <div className="mb-4 flex items-center gap-2 text-sm text-red-600 bg-red-50 border border-red-100 rounded-xl p-3">
//               <i className="bi bi-exclamation-circle-fill"></i>
//               <span>{error}</span>
//             </div>
//           )}
//           {success && (
//             <div className="mb-4 flex items-center gap-2 text-sm text-green-600 bg-green-50 border border-green-100 rounded-xl p-3">
//               <i className="bi bi-check-circle-fill"></i>
//               <span>{success}</span>
//             </div>
//           )}

//           <form onSubmit={handleSubmit} className="space-y-4">
//             <div className="grid grid-cols-2 gap-4">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1.5">First Name</label>
//                 <input type="text" name="first_name" value={form.first_name} onChange={handleChange} required className={inputClass} />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1.5">Last Name</label>
//                 <input type="text" name="last_name" value={form.last_name} onChange={handleChange} required className={inputClass} />
//               </div>
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1.5">Username</label>
//               <input type="text" name="username" value={form.username} onChange={handleChange} required className={inputClass} />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
//               <input type="email" name="email" value={form.email} onChange={handleChange} required className={inputClass} />
//             </div>

//             <div className="grid grid-cols-2 gap-4">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone</label>
//                 <input type="tel" name="phone_number" value={form.phone_number} onChange={handleChange} required placeholder="0712..." className={inputClass} />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1.5">National ID</label>
//                 <input type="text" name="national_id" value={form.national_id} onChange={handleChange} required className={inputClass} />
//               </div>
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1.5">Password</label>
//               <input type="password" name="password" value={form.password} onChange={handleChange} required className={inputClass} />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1.5">Confirm Password</label>
//               <input type="password" name="confirmPassword" value={form.confirmPassword} onChange={handleChange} required className={inputClass} />
//             </div>

//             <button
//               type="submit"
//               disabled={loading}
//               className="w-full py-3 rounded-xl bg-gradient-to-r from-teal-600 to-teal-700 text-white font-semibold hover:opacity-90 transition disabled:opacity-60 flex items-center justify-center gap-2"
//             >
//               {loading ? (
//                 <>
//                   <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin"></span>
//                   Creating account...
//                 </>
//               ) : (
//                 <>
//                   <i className="bi bi-person-plus"></i>
//                   Create Account
//                 </>
//               )}
//             </button>
//           </form>

//           <p className="mt-6 text-center text-sm text-gray-500">
//             Already have an account?{' '}
//             <Link to="/login" className="text-teal-600 font-semibold hover:underline">
//               Sign in
//             </Link>
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Register;


// src/Register.jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone_number: '',
    first_name: '',
    last_name: '',
    national_id: '',
    role: 'customer',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // ✅ Client-side validation
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (form.password.length < 8) {
      setError('Password must be at least 8 characters');
      return;
    }

    if (!form.email.includes('@')) {
      setError('Please enter a valid email address');
      return;
    }

    setLoading(true);
    
    const payload = {
      username: form.username,
      email: form.email,
      password: form.password,
      confirmPassword: form.confirmPassword,
      phone_number: form.phone_number,
      first_name: form.first_name,
      last_name: form.last_name,
      national_id: form.national_id,
      role: form.role,
    };
    
    const result = await register(payload);
    setLoading(false);

    if (result.success) {
      setSuccess('Registration successful! Redirecting to login...');
      setTimeout(() => navigate('/login'), 2000);
    } else {
      setError(result.error || 'Registration failed. Please try again.');
    }
  };

  const inputClass =
    'w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-300 focus:border-teal-400 outline-none transition';

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-navy-900 via-teal-900 to-teal-700 px-4 py-10 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-teal-400 blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-copper-400 blur-3xl"></div>
      </div>

      <div className="relative w-full max-w-lg">
        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-10">
          <div className="text-center mb-8">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-teal-600 to-navy-800 flex items-center justify-center text-white text-2xl shadow-lg">
              <i className="bi bi-droplet-half"></i>
            </div>
            <h1 className="mt-4 font-display text-2xl font-bold text-navy-900">Create Account</h1>
            <p className="text-sm text-gray-500 mt-1">Join KBFixtures today</p>
          </div>

          {error && (
            <div className="mb-4 flex items-center gap-2 text-sm text-red-600 bg-red-50 border border-red-100 rounded-xl p-3">
              <i className="bi bi-exclamation-circle-fill"></i>
              <span>{error}</span>
            </div>
          )}
          {success && (
            <div className="mb-4 flex items-center gap-2 text-sm text-green-600 bg-green-50 border border-green-100 rounded-xl p-3">
              <i className="bi bi-check-circle-fill"></i>
              <span>{success}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">First Name</label>
                <input 
                  type="text" 
                  name="first_name" 
                  value={form.first_name} 
                  onChange={handleChange} 
                  required 
                  className={inputClass} 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Last Name</label>
                <input 
                  type="text" 
                  name="last_name" 
                  value={form.last_name} 
                  onChange={handleChange} 
                  required 
                  className={inputClass} 
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Username</label>
              <input 
                type="text" 
                name="username" 
                value={form.username} 
                onChange={handleChange} 
                required 
                className={inputClass} 
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
              <input 
                type="email" 
                name="email" 
                value={form.email} 
                onChange={handleChange} 
                required 
                className={inputClass} 
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone</label>
                <input 
                  type="tel" 
                  name="phone_number" 
                  value={form.phone_number} 
                  onChange={handleChange} 
                  required 
                  placeholder="0712..." 
                  className={inputClass} 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">National ID</label>
                <input 
                  type="text" 
                  name="national_id" 
                  value={form.national_id} 
                  onChange={handleChange} 
                  required 
                  className={inputClass} 
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Password</label>
              <input 
                type="password" 
                name="password" 
                value={form.password} 
                onChange={handleChange} 
                required 
                minLength="8"
                className={inputClass} 
              />
              <p className="text-xs text-gray-400 mt-1">Must be at least 8 characters</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Confirm Password</label>
              <input 
                type="password" 
                name="confirmPassword" 
                value={form.confirmPassword} 
                onChange={handleChange} 
                required 
                className={inputClass} 
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-teal-600 to-teal-700 text-white font-semibold hover:opacity-90 transition disabled:opacity-60 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin"></span>
                  Creating account...
                </>
              ) : (
                <>
                  <i className="bi bi-person-plus"></i>
                  Create Account
                </>
              )}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-500">
            Already have an account?{' '}
            <Link to="/login" className="text-teal-600 font-semibold hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;