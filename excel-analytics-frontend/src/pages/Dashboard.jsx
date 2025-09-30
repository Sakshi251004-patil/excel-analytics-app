import { useEffect, useState, useCallback } from 'react';
import Particles from 'react-tsparticles';
import { loadSlim } from 'tsparticles-slim';
import { FiUploadCloud, FiBarChart2, FiActivity, FiHelpCircle } from 'react-icons/fi';

import UploadPage from './UploadPage';
import GuideModal from '../components/GuideModal';
import Navbar from '../components/Navbar'; // 1. Import the Navbar
import './Dashboard.css';

function Dashboard() {
  const [userName, setUserName] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const particlesInit = useCallback(async (engine) => {
    await loadSlim(engine);
  }, []);

  useEffect(() => {
    const user = localStorage.getItem('user');
    if (user) {
      const parsedUser = JSON.parse(user);
      setUserName(parsedUser.name || 'User');
    }
  }, []);

  const particleOptions = {
    // ... your particleOptions object (no changes needed)
    background: { color: { value: 'transparent' } }, fpsLimit: 60, interactivity: { events: { onHover: { enable: true, mode: 'repulse' }, resize: true }, modes: { repulse: { distance: 100, duration: 0.4 } } }, particles: { color: { value: '#a894fd' }, links: { color: '#ffffff', distance: 150, enable: true, opacity: 0.15, width: 1 }, move: { direction: 'none', enable: true, outModes: { default: 'bounce' }, random: false, speed: 1, straight: false }, number: { density: { enable: true, area: 800 }, value: 80 }, opacity: { value: 0.3 }, shape: { type: 'circle' }, size: { value: { min: 1, max: 3 } } }, detectRetina: true
  };

  return (
    <>
      <Navbar /> {/* 2. Add the Navbar component here */}
      <GuideModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      
      {/* 3. Add padding-top to push content below the fixed navbar */}
      <div className="dashboard-container pt-20"> 
        <Particles id="tsparticles" init={particlesInit} options={particleOptions} />

        <div className="relative z-10 px-6 py-12">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12 animate-fade-in-slow">
              <h1 className="text-5xl font-bold text-white drop-shadow-xl">
                Welcome back, {userName}!
              </h1>
              <p className="text-gray-300 mt-3 text-lg">Ready to turn data into insights? 🚀</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12 animate-fade-in-slow" style={{ animationDelay: '0.2s' }}>
              <div className="glass-card">
                <FiUploadCloud className="card-icon mx-auto" />
                <h2 className="card-title">Uploads</h2>
                <p className="card-value">5 Files</p>
              </div>
              <div className="glass-card">
                <FiBarChart2 className="card-icon mx-auto" />
                <h2 className="card-title">Charts Created</h2>
                <p className="card-value">12 Visuals</p>
              </div>
              <div className="glass-card">
                <FiActivity className="card-icon mx-auto" />
                <h2 className="card-title">Last Activity</h2>
                <p className="card-value">2h ago</p>
              </div>
              
              <div 
                className="glass-card cursor-pointer" 
                onClick={() => setIsModalOpen(true)}
              >
                <FiHelpCircle className="card-icon mx-auto" />
                <h2 className="card-title">Quick Guide</h2>
                <p className="card-value text-base mt-3">Show me how</p>
              </div>
            </div>

            <div className="glass-card p-6 md:p-8 animate-fade-in-slow" style={{ animationDelay: '0.4s' }}>
              <h2 className="text-2xl text-left font-bold mb-4 text-white">
                📤 Create New Analysis
              </h2>
              <UploadPage />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Dashboard;