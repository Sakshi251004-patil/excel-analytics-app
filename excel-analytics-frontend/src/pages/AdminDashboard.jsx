// AdminDashboard.jsx
import { useEffect, useState } from 'react';
import axios from 'axios';

function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [files, setFiles] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem('token');
      try {
        const userRes = await axios.get('http://localhost:5000/api/admin/users', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUsers(userRes.data);

        const fileRes = await axios.get('http://localhost:5000/api/admin/files', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setFiles(fileRes.data);
      } catch (error) {
        console.error('❌ Admin data fetch error:', error);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="p-6 bg-white dark:bg-gray-900 text-gray-800 dark:text-white min-h-screen">
      <h1 className="text-3xl font-bold mb-6">📊 Admin Dashboard</h1>

      {/* Users Table */}
      <div className="mb-10">
        <h2 className="text-xl font-semibold mb-2">👥 Registered Users</h2>
        <table className="min-w-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700">
          <thead>
            <tr className="bg-gray-100 dark:bg-gray-700">
              <th className="px-4 py-2 border">Name</th>
              <th className="px-4 py-2 border">Email</th>
              <th className="px-4 py-2 border">Role</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, i) => (
              <tr key={i} className="text-center">
                <td className="px-4 py-2 border">{user.name}</td>
                <td className="px-4 py-2 border">{user.email}</td>
                <td className="px-4 py-2 border">{user.role}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Files Table */}
      <div>
        <h2 className="text-xl font-semibold mb-2">📁 Uploaded Files</h2>
        <table className="min-w-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700">
          <thead>
            <tr className="bg-gray-100 dark:bg-gray-700">
              <th className="px-4 py-2 border">File Name</th>
              <th className="px-4 py-2 border">Uploader</th>
              <th className="px-4 py-2 border">Uploaded At</th>
            </tr>
          </thead>
          <tbody>
            {files.map((file, i) => (
              <tr key={i} className="text-center">
                <td className="px-4 py-2 border">{file.name}</td>
                <td className="px-4 py-2 border">{file.user?.name || 'N/A'}</td>
                <td className="px-4 py-2 border">{new Date(file.uploadedAt).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminDashboard;

