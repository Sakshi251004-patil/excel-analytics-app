import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Mail, Lock } from 'lucide-react'; 

// 👇 Importing the new, dedicated login.css file
import './login.css'; 

function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', form);
      const { token, user } = res.data;

      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));

      if (user.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/dashboard');
      }
    } catch (err) {
      console.error('❌ Login error:', err);
      setError(err.response?.data?.msg || 'Login failed. Please check your credentials.');
    }
  };

  return (
    <div className="login-container min-h-screen flex items-center justify-center px-4 text-white">
      
      {/* Floating Decorative Shapes */}
      <div className="floating-shape" style={{ bottom: '10%', left: '15%', width: '130px', height: '130px', borderRadius: '50%', animationDuration: '32s' }}></div>
      <div className="floating-shape" style={{ top: '25%', right: '10%', width: '80px', height: '80px', borderRadius: '20%', animationDuration: '40s' }}></div>
      <div className="floating-shape" style={{ bottom: '5%', left: '40%', width: '110px', height: '110px', borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%', animationDuration: '48s' }}></div>


      <div className="login-card rounded-3xl p-10 w-full max-w-md relative z-20">
        
        <h2 className="text-4xl font-extrabold text-center text-white mb-4">
          🔐 Welcome Back!
        </h2>
        <p className="text-center text-gray-300 mb-8">
          Sign in to access <span className="text-cyan-400 font-semibold">Excel Analytics</span>
        </p>

        {error && <p className="text-red-400 text-sm text-center mb-4">{error}</p>}
        
        <form onSubmit={handleSubmit} className="space-y-6">
          
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-cyan-400 w-5 h-5" />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              required
              autoComplete="email" 
              className="login-input w-full px-4 pl-10 py-3 rounded-lg focus:outline-none"
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-cyan-400 w-5 h-5" />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              required
              autoComplete="current-password" 
              className="login-input w-full px-4 pl-10 py-3 rounded-lg focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white py-3 rounded-lg font-semibold text-lg shadow-md transition transform hover:scale-[1.01] login-button"
          >
            ➡️ Login
          </button>
        </form>

        <p className="text-sm text-center text-gray-400 mt-6">
          Don’t have an account? 
          <button 
            type="button" 
            onClick={() => navigate('/register')}
            className="text-cyan-400 hover:text-cyan-300 font-medium ml-1 transition"
          >
            Register here
          </button>
        </p>
      </div>
    </div>
  );
}

export default LoginPage;