// src/pages/Dashboard.jsx
import UploadPage from './UploadPage';
import { useEffect, useState } from 'react';

function Dashboard() {
  const [userName, setUserName] = useState('');

  useEffect(() => {
    const user = localStorage.getItem('user');
    if (user) {
      const parsedUser = JSON.parse(user);
      setUserName(parsedUser.name || 'User');
    }
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-blue-50 dark:from-gray-900 dark:to-gray-800 text-gray-900 dark:text-white px-6 py-8">
      <div className="max-w-7xl mx-auto">
        {/* Welcome */}
        <div className="text-center mb-10 animate-fade-in">
          <h1 className="text-4xl font-bold text-blue-900 dark:text-white">🎯 Welcome, {userName}!</h1>
          <p className="text-gray-600 dark:text-gray-300 mt-2">Your personalized Excel analytics dashboard</p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10 animate-fade-in">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow hover:shadow-lg transition duration-300">
            <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-200">📁 Uploads</h2>
            <p className="text-3xl font-bold text-blue-700 dark:text-blue-300 mt-2">+ New File</p>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow hover:shadow-lg transition duration-300">
            <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-200">📊 Charts</h2>
            <p className="text-3xl font-bold text-green-600 dark:text-green-300 mt-2">Live Data</p>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow hover:shadow-lg transition duration-300">
            <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-200">🕒 Recent Activity</h2>
            <p className="text-3xl font-bold text-purple-600 dark:text-purple-300 mt-2">Tracked</p>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow hover:shadow-lg transition duration-300">
            <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-200">💡 Tips</h2>
            <p className="text-md text-gray-500 dark:text-gray-400 mt-2">Use filters to explore trends!</p>
          </div>
        </div>

        {/* Upload & Charts Section */}
        <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-xl animate-fade-in">
          <h2 className="text-2xl font-bold mb-4 text-blue-700 dark:text-blue-300">📤 Upload & Visualize Excel Data</h2>
          <UploadPage />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
