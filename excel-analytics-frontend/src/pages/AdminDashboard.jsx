// AdminDashboard.jsx
import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom'; // Import useNavigate for potential redirect
import { Users, FileText, PieChart } from 'lucide-react'; // Lucide icons

function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [files, setFiles] = useState([]);
  const navigate = useNavigate(); // Initialize navigate

  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        console.error('❌ No token found. Redirecting to login.');
        navigate('/login'); // Redirect unauthenticated users
        return; 
      }
      try {
        // --- Fetch Users ---
        const userRes = await axios.get('http://localhost:5000/api/admin/users', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUsers(userRes.data);

        // --- Fetch Files ---
        const fileRes = await axios.get('http://localhost:5000/api/admin/files', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setFiles(fileRes.data);
      } catch (error) {
        console.error('❌ Admin data fetch error:', error);
        // Handle token expiration or unauthorized access
        if (error.response?.status === 401 || error.response?.status === 403) {
             navigate('/login');
        }
      }
    };
    fetchData();
  }, [navigate]); // Add navigate to dependency array

  // Helper component for styled dashboard cards
  const DashboardCard = ({ title, icon: Icon, children }) => (
    <div className="bg-gray-800 p-6 rounded-xl shadow-2xl border border-gray-700/50 hover:border-cyan-500/50 transition duration-300">
      <div className="flex items-center mb-4">
        <Icon className="w-6 h-6 text-cyan-400 mr-3" />
        <h2 className="text-xl font-semibold text-white">{title}</h2>
      </div>
      {children}
    </div>
  );

  return (
    // Designer Dark Dashboard Layout
    <div className="p-8 bg-gray-900 min-h-screen text-white">
      
      <h1 className="text-4xl font-extrabold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
        📊 Admin Control Panel
      </h1>

      {/* --- Key Metrics / Stats Overview --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <div className="bg-gray-800 p-5 rounded-lg shadow-lg border-l-4 border-purple-500">
          <p className="text-gray-400">Total Users</p>
          <p className="text-3xl font-bold mt-1 text-white">{users.length}</p>
        </div>
        <div className="bg-gray-800 p-5 rounded-lg shadow-lg border-l-4 border-cyan-500">
          <p className="text-gray-400">Total Files</p>
          <p className="text-3xl font-bold mt-1 text-white">{files.length}</p>
        </div>
        <div className="bg-gray-800 p-5 rounded-lg shadow-lg border-l-4 border-indigo-500">
          <p className="text-gray-400">Admins</p>
          <p className="text-3xl font-bold mt-1 text-white">{users.filter(u => u.role === 'admin').length}</p>
        </div>
        <div className="bg-gray-800 p-5 rounded-lg shadow-lg border-l-4 border-pink-500">
          <p className="text-gray-400">Total Data Points</p>
          <p className="text-2xl font-bold mt-1 text-white">1.2M</p> {/* Placeholder */}
        </div>
      </div>
      
      {/* --- Main Data Tables --- */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Users Table Card */}
        <DashboardCard title="Registered Users" icon={Users}>
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="border-b border-gray-700 text-left text-gray-400">
                  <th className="px-4 py-3 font-medium">Name</th>
                  <th className="px-4 py-3 font-medium">Email</th>
                  <th className="px-4 py-3 font-medium">Role</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user._id} className="border-b border-gray-800 hover:bg-gray-700/50 transition duration-150">
                    <td className="px-4 py-3 font-medium text-purple-300">{user.name}</td>
                    <td className="px-4 py-3 text-gray-300">{user.email}</td>
                    <td className={`px-4 py-3 font-semibold ${user.role === 'admin' ? 'text-pink-400' : 'text-cyan-400'}`}>
                      {user.role}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {users.length === 0 && <p className="p-4 text-center text-gray-500">No users found.</p>}
          </div>
        </DashboardCard>

        {/* Files Table Card */}
        <DashboardCard title="Uploaded Files" icon={FileText}>
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="border-b border-gray-700 text-left text-gray-400">
                  <th className="px-4 py-3 font-medium">File Name</th>
                  <th className="px-4 py-3 font-medium">Uploader</th>
                  <th className="px-4 py-3 font-medium">Date</th>
                </tr>
              </thead>
              <tbody>
                {files.map((file) => {
                  // ✅ FIX: Use file.createdAt and validate date object to prevent "Invalid Date" / "N/A"
                  const dateObject = new Date(file.createdAt); 
                  const formattedDate = isNaN(dateObject) 
                                        ? 'N/A' 
                                        : dateObject.toLocaleDateString();

                  return (
                    <tr key={file._id} className="border-b border-gray-800 hover:bg-gray-700/50 transition duration-150">
                      <td className="px-4 py-3 font-medium text-cyan-300">{file.name}</td>
                      <td className="px-4 py-3 text-purple-300">{file.user?.name || 'System'}</td>
                      <td className="px-4 py-3 text-gray-400">
                        {formattedDate} 
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            {files.length === 0 && <p className="p-4 text-center text-gray-500">No files found.</p>}
          </div>
        </DashboardCard>

      </div>
    </div>
  );
}

export default AdminDashboard;