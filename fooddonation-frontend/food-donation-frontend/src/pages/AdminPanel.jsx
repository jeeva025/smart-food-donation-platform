import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';

const AdminPanel = () => {
  const { user, logout } = useContext(AuthContext);
  const [users, setUsers] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAdminData();
  }, []);

  const fetchAdminData = async () => {
    setLoading(true);
    try {
      // Fetch both users and platform stats concurrently
      const [usersRes, statsRes] = await Promise.all([
        api.get('/admin/users'),
        api.get('/dashboard/stats')
      ]);
      setUsers(usersRes.data);
      setStats(statsRes.data);
    } catch (error) {
      console.error("Failed to fetch admin data", error);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (userId) => {
    try {
      await api.put(`/admin/users/${userId}/approve`);
      // Update local state to reflect the change immediately
      setUsers(users.map(u => u.id === userId ? { ...u, enabled: true } : u));
      alert("User approved successfully!");
    } catch (error) {
      alert("Failed to approve user.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-12">
      {/* Navbar */}
      <nav className="bg-slate-900 shadow-sm px-6 py-4 flex justify-between items-center text-white">
        <h1 className="text-2xl font-bold">Admin Console</h1>
        <div className="flex items-center gap-4">
          <span className="font-medium text-slate-300">Admin: {user?.name}</span>
          <button onClick={logout} className="px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-md text-sm font-medium transition">
            Logout
          </button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        
        {/* Quick Stats Summary */}
        {stats && (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
             <div className="bg-white p-5 rounded-lg shadow-sm border border-slate-200">
               <p className="text-sm text-slate-500 font-medium">Total Donations</p>
               <p className="text-2xl font-bold text-slate-900">{stats.totalDonations}</p>
             </div>
             <div className="bg-white p-5 rounded-lg shadow-sm border border-slate-200">
               <p className="text-sm text-slate-500 font-medium">Completed Pickups</p>
               <p className="text-2xl font-bold text-slate-900">{stats.successfulPickups}</p>
             </div>
             <div className="bg-white p-5 rounded-lg shadow-sm border border-slate-200">
               <p className="text-sm text-slate-500 font-medium">Registered Restaurants</p>
               <p className="text-2xl font-bold text-slate-900">{stats.totalRestaurants}</p>
             </div>
             <div className="bg-white p-5 rounded-lg shadow-sm border border-slate-200">
               <p className="text-sm text-slate-500 font-medium">Registered NGOs</p>
               <p className="text-2xl font-bold text-slate-900">{stats.totalNGOs}</p>
             </div>
          </div>
        )}

        {/* User Management Table */}
        <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 bg-slate-50">
            <h2 className="text-lg font-bold text-slate-900">User Management & Approvals</h2>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-600">
              <thead className="bg-slate-50 text-slate-700 uppercase">
                <tr>
                  <th className="px-6 py-3">ID</th>
                  <th className="px-6 py-3">Organization Name</th>
                  <th className="px-6 py-3">Email</th>
                  <th className="px-6 py-3">Role</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3">Action</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan="6" className="px-6 py-4 text-center">Loading users...</td></tr>
                ) : users.length === 0 ? (
                  <tr><td colSpan="6" className="px-6 py-4 text-center">No users found.</td></tr>
                ) : (
                  users.map((u) => (
                    <tr key={u.id} className="border-b border-slate-100 hover:bg-slate-50">
                      <td className="px-6 py-4 font-medium">{u.id}</td>
                      <td className="px-6 py-4 font-bold text-slate-900">{u.name}</td>
                      <td className="px-6 py-4">{u.email}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded text-xs font-bold ${
                          u.role === 'ADMIN' ? 'bg-purple-100 text-purple-700' : 
                          u.role === 'RESTAURANT' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                        }`}>
                          {u.role}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded text-xs font-bold ${u.enabled ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                          {u.enabled ? 'Active' : 'Pending Approval'}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        {!u.enabled && (
                          <button 
                            onClick={() => handleApprove(u.id)}
                            className="bg-slate-900 text-white px-3 py-1.5 rounded text-xs font-medium hover:bg-slate-800 transition"
                          >
                            Approve User
                          </button>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AdminPanel;