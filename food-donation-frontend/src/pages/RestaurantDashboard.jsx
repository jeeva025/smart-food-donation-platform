import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';

const RestaurantDashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  // Form State
  const [formData, setFormData] = useState({
    foodName: '',
    quantity: '',
    description: '',
    expiryTime: '',
    imageUrl: ''
  });

  useEffect(() => {
    fetchMyDonations();
  }, []);

  const fetchMyDonations = async () => {
    try {
      const response = await api.get('/donations/me');
      setDonations(response.data);
    } catch (error) {
      console.error("Failed to fetch donations", error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    
    try {
      // Format datetime to match Spring Boot expectation
      const formattedData = {
        ...formData,
        // Ensure datetime string has seconds if required by backend, or just pass as standard ISO
        expiryTime: new Date(formData.expiryTime).toISOString().slice(0, 19) 
      };

      await api.post('/donations', formattedData);
      setMessage('Donation posted successfully!');
      setFormData({ foodName: '', quantity: '', description: '', expiryTime: '', imageUrl: '' });
      fetchMyDonations(); // Refresh the list
    } catch (error) {
      setMessage('Failed to post donation. Please try again.');
    }
  };

  // Helper to color-code statuses
  const getStatusColor = (status) => {
    switch(status) {
      case 'AVAILABLE': return 'bg-green-100 text-green-800';
      case 'ACCEPTED': return 'bg-blue-100 text-blue-800';
      case 'SCHEDULED': return 'bg-purple-100 text-purple-800';
      case 'COMPLETED': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navbar */}
      <nav className="bg-white shadow-sm px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-green-600">Smart Food Donation</h1>
        <div className="flex items-center gap-4">
          <span className="text-slate-600 font-medium">Hello, {user?.name}</span>
          <button onClick={logout} className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-md text-sm font-medium transition">
            Logout
          </button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Post Donation Form */}
          <div className="lg:col-span-1 bg-white p-6 rounded-xl shadow-sm border border-slate-100 h-fit">
            <h2 className="text-lg font-bold text-slate-900 mb-4">Post Surplus Food</h2>
            
            {message && (
              <div className={`p-3 mb-4 rounded text-sm ${message.includes('success') ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                {message}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Food Name</label>
                <input type="text" name="foodName" required value={formData.foodName} onChange={handleChange} className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" placeholder="e.g., Veg Biryani" />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Quantity</label>
                <input type="text" name="quantity" required value={formData.quantity} onChange={handleChange} className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" placeholder="e.g., 20 Servings" />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Expiry Time</label>
                <input type="datetime-local" name="expiryTime" required value={formData.expiryTime} onChange={handleChange} className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
                <textarea name="description" rows="2" value={formData.description} onChange={handleChange} className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" placeholder="Any allergy info or details..." />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Image URL (Optional)</label>
                <input type="url" name="imageUrl" value={formData.imageUrl} onChange={handleChange} className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" placeholder="https://..." />
              </div>

              <button type="submit" className="w-full bg-green-600 text-white font-medium py-2 rounded-md hover:bg-green-700 transition">
                Donate Food
              </button>
            </form>
          </div>

          {/* Donation History List */}
          <div className="lg:col-span-2">
            <h2 className="text-xl font-bold text-slate-900 mb-4">Your Donation History</h2>
            
            {loading ? (
              <p className="text-slate-500">Loading your donations...</p>
            ) : donations.length === 0 ? (
              <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 text-center">
                <p className="text-slate-500">You haven't posted any donations yet.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {donations.map((donation) => (
                  <div key={donation.id} className="bg-white p-5 rounded-xl shadow-sm border border-slate-100 flex flex-col sm:flex-row gap-4">
                    {donation.imageUrl ? (
                      <img src={donation.imageUrl} alt={donation.foodName} className="w-full sm:w-32 h-32 object-cover rounded-lg" />
                    ) : (
                      <div className="w-full sm:w-32 h-32 bg-slate-100 rounded-lg flex items-center justify-center text-slate-400">
                        No Image
                      </div>
                    )}
                    
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="text-lg font-bold text-slate-900">{donation.foodName}</h3>
                          <p className="text-sm text-slate-500">{donation.quantity}</p>
                        </div>
                        <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${getStatusColor(donation.status)}`}>
                          {donation.status}
                        </span>
                      </div>
                      
                      <p className="mt-2 text-sm text-slate-600 line-clamp-2">{donation.description}</p>
                      
                      <div className="mt-4 text-xs text-slate-500">
                        Expires: {new Date(donation.expiryTime).toLocaleString()}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default RestaurantDashboard;