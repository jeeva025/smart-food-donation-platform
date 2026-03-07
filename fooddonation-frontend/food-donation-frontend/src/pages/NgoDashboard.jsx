import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';

const NgoDashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const [nearbyDonations, setNearbyDonations] = useState([]);
  const [myPickups, setMyPickups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [radius, setRadius] = useState(10); // Default 10km radius
  
  // State for scheduling modal/inline form
  const [schedulingDonationId, setSchedulingDonationId] = useState(null);
  const [pickupTime, setPickupTime] = useState('');

  useEffect(() => {
    fetchDashboardData();
  }, [radius]);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const [donationsRes, pickupsRes] = await Promise.all([
        api.get(`/donations/nearby?radiusKm=${radius}`),
        api.get('/dashboard/pickups/me')
      ]);
      setNearbyDonations(donationsRes.data);
      setMyPickups(pickupsRes.data);
    } catch (error) {
      console.error("Failed to fetch NGO data", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAcceptAndSchedule = async (donationId) => {
    if (!pickupTime) {
      alert("Please select a pickup time first.");
      return;
    }

    try {
      // Step 1: Accept the donation
      await api.post(`/donations/${donationId}/accept`);
      
      // Step 2: Schedule the pickup
      // Format datetime for Spring Boot
      const formattedTime = new Date(pickupTime).toISOString().slice(0, 19);
      await api.post('/dashboard/pickup/schedule', {
        donationId: donationId,
        pickupTime: formattedTime
      });

      alert("Successfully claimed and scheduled!");
      setSchedulingDonationId(null);
      setPickupTime('');
      fetchDashboardData(); // Refresh both lists
    } catch (error) {
      alert(error.response?.data?.message || "Failed to accept and schedule.");
    }
  };

  const handleMarkCompleted = async (pickupId) => {
    try {
      await api.put(`/dashboard/pickup/${pickupId}/complete`);
      fetchDashboardData();
    } catch (error) {
      alert("Failed to mark as completed.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navbar */}
      <nav className="bg-white shadow-sm px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-blue-600">Smart Food Donation - NGO</h1>
        <div className="flex items-center gap-4">
          <span className="text-slate-600 font-medium">Hello, {user?.name}</span>
          <button onClick={logout} className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-md text-sm font-medium transition">
            Logout
          </button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Radius Filter */}
        <div className="mb-6 flex items-center gap-4 bg-white p-4 rounded-lg shadow-sm border border-slate-100 w-fit">
          <label className="text-sm font-medium text-slate-700">Search Radius (km):</label>
          <input 
            type="number" 
            value={radius} 
            onChange={(e) => setRadius(e.target.value)}
            className="w-20 rounded border border-slate-300 px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            min="1"
            max="100"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Nearby Donations Column */}
          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-green-500"></span>
              Available Nearby
            </h2>
            
            {loading ? (
              <p className="text-slate-500 text-sm">Scanning area...</p>
            ) : nearbyDonations.length === 0 ? (
              <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 text-center">
                <p className="text-slate-500">No available donations within {radius}km right now.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {nearbyDonations.map((donation) => (
                  <div key={donation.id} className="bg-white p-5 rounded-xl shadow-sm border border-slate-100">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-lg font-bold text-slate-900">{donation.foodName}</h3>
                      <span className="text-sm font-semibold text-green-600">{donation.quantity}</span>
                    </div>
                    <p className="text-sm text-slate-600 mb-1"><span className="font-medium">Restaurant:</span> {donation.restaurantName}</p>
                    <p className="text-sm text-slate-600 mb-3"><span className="font-medium">Location:</span> {donation.restaurantAddress}</p>
                    <p className="text-xs text-slate-500 mb-4 bg-slate-50 p-2 rounded">Expires: {new Date(donation.expiryTime).toLocaleString()}</p>

                    {schedulingDonationId === donation.id ? (
                      <div className="flex items-center gap-2 mt-4 pt-4 border-t border-slate-100">
                        <input 
                          type="datetime-local" 
                          value={pickupTime}
                          onChange={(e) => setPickupTime(e.target.value)}
                          className="flex-1 rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" 
                        />
                        <button 
                          onClick={() => handleAcceptAndSchedule(donation.id)}
                          className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition"
                        >
                          Confirm
                        </button>
                        <button 
                          onClick={() => {setSchedulingDonationId(null); setPickupTime('');}}
                          className="bg-slate-200 text-slate-700 px-4 py-2 rounded-md text-sm font-medium hover:bg-slate-300 transition"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button 
                        onClick={() => setSchedulingDonationId(donation.id)}
                        className="w-full bg-green-600 text-white font-medium py-2 rounded-md hover:bg-green-700 transition"
                      >
                        Claim & Schedule Pickup
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* My Pickups Column */}
          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-blue-500"></span>
              My Pickups
            </h2>

            {loading ? (
              <p className="text-slate-500 text-sm">Loading schedule...</p>
            ) : myPickups.length === 0 ? (
              <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 text-center">
                <p className="text-slate-500">You have no scheduled pickups.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {myPickups.map((pickup) => (
                  <div key={pickup.id} className="bg-white p-5 rounded-xl shadow-sm border border-slate-100 flex justify-between items-center">
                    <div>
                      <h3 className="text-md font-bold text-slate-900">{pickup.donation?.foodName || 'Donation'}</h3>
                      <p className="text-sm text-slate-600">Pickup Time: {new Date(pickup.pickupTime).toLocaleString()}</p>
                      <span className={`inline-block mt-2 px-2 py-1 rounded text-xs font-bold ${
                        pickup.status === 'COMPLETED' ? 'bg-gray-100 text-gray-700' : 'bg-blue-100 text-blue-700'
                      }`}>
                        {pickup.status}
                      </span>
                    </div>
                    
                    {pickup.status !== 'COMPLETED' && (
                      <button 
                        onClick={() => handleMarkCompleted(pickup.id)}
                        className="bg-slate-800 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-slate-900 transition"
                      >
                        Mark Completed
                      </button>
                    )}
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

export default NgoDashboard;