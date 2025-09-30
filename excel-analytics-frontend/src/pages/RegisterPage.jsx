import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
// Ensure 'lucide-react' is installed (npm install lucide-react)
import { User, Mail, Lock, ChevronDown } from 'lucide-react'; 

// Import the shared custom dark-theme CSS file
import './login.css'; 

function RegisterPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    role: 'user'
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/auth/register', form);
      alert(res.data.msg || 'Registered successfully!');
      navigate('/login');
    } catch (err) {
      alert(err.response?.data?.msg || 'Registration failed');
      console.error('❌ Register error:', err);
    }
  };

  return (
    // Uses 'login-container' for animated background and dark theme
    <div className="login-container min-h-screen flex items-center justify-center px-4 text-white">
      
      {/* Floating Decorative Shapes for Animation */}
      <div className="floating-shape" style={{ top: '10%', left: '10%', width: '150px', height: '150px', borderRadius: '50%', animationDuration: '30s' }}></div>
      <div className="floating-shape" style={{ bottom: '20%', right: '15%', width: '100px', height: '100px', borderRadius: '20%', animationDuration: '35s' }}></div>
      <div className="floating-shape" style={{ top: '5%', right: '20%', width: '120px', height: '120px', borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%', animationDuration: '45s' }}></div>


      {/* Uses 'login-card' for glassmorphism */}
      <div className="login-card rounded-3xl p-10 w-full max-w-md relative z-20">
        <h2 className="text-4xl font-extrabold text-center text-white mb-6">
          🎉 Create Your Account
        </h2>
        <p className="text-center text-gray-300 mb-6">
          Join <span className="text-purple-400 font-semibold">Excel Analytics</span>
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          
          {/* Name Input with Icon */}
          <div className="relative">
            <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-purple-400 w-5 h-5" />
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              onChange={handleChange}
              value={form.name}
              required
              className="login-input w-full px-4 pl-10 py-3 rounded-lg focus:outline-none"
            />
          </div>

          {/* Email Input with Icon */}
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-purple-400 w-5 h-5" />
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              onChange={handleChange}
              value={form.email}
              required
              className="login-input w-full px-4 pl-10 py-3 rounded-lg focus:outline-none"
            />
          </div>

          {/* Password Input with Icon */}
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-purple-400 w-5 h-5" />
            <input
              type="password"
              name="password"
              placeholder="Password"
              onChange={handleChange}
              value={form.password}
              required
              className="login-input w-full px-4 pl-10 py-3 rounded-lg focus:outline-none"
            />
          </div>

          {/* Role Select with Custom Arrow */}
          <div className="relative">
            <select
              name="role"
              value={form.role}
              onChange={handleChange}
              className="login-input w-full px-4 py-3 rounded-lg focus:outline-none appearance-none pr-10"
            >
              <option className="bg-[#24243e] text-white" value="user">User</option>
              <option className="bg-[#24243e] text-white" value="admin">Admin</option>
            </select>
            {/* Custom Arrow Icon */}
            <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-purple-400 w-5 h-5 pointer-events-none" />
          </div>

          <button
            type="submit"
            // Purple gradient for REGISTER (distinct from Login's blue/cyan)
            className="w-full bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600 text-white py-3 rounded-lg font-semibold text-lg shadow-md transition transform hover:scale-[1.01] login-button"
          >
            ✍️ Register
          </button>
        </form>
        
        {/* Navigation to Login Page */}
        <p className="text-center text-gray-400 mt-6 text-sm">
            Already have an account? 
            <button 
                type="button" 
                onClick={() => navigate('/login')}
                className="text-purple-400 hover:text-purple-300 font-medium ml-1 transition"
            >
                Login here
            </button>
        </p>
      </div>
    </div>
  );
}

export default RegisterPage;