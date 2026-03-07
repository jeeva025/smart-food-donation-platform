import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const Home = () => {
  const [stats, setStats] = useState({
    totalDonations: 0,
    successfulPickups: 0,
    totalRestaurants: 0,
    totalNGOs: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        // We use our public or generic endpoint for stats
        const response = await api.get('/dashboard/stats');
        setStats(response.data);
      } catch (error) {
        console.error("Failed to load platform stats", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Navigation */}
      <nav className="bg-white shadow-sm px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-green-600">Smart Food Donation</h1>
        <Link 
          to="/login" 
          className="bg-green-600 text-white px-5 py-2 rounded-md font-medium hover:bg-green-700 transition"
        >
          Login / Register
        </Link>
      </nav>

      {/* Hero Section */}
      <main className="flex-grow flex flex-col items-center justify-center text-center px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-extrabold text-slate-900 sm:text-5xl lg:text-6xl mb-6">
          Bridge the Gap Between <br className="hidden sm:block" />
          <span className="text-green-600">Surplus and Starvation</span>
        </h2>
        <p className="max-w-2xl mx-auto text-xl text-slate-600 mb-10">
          Our platform seamlessly connects restaurants with excess food to local NGOs, ensuring that perfectly good meals reach those in need rather than the landfill.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/login" className="bg-green-600 text-white px-8 py-3 rounded-md text-lg font-medium hover:bg-green-700 transition">
            Donate Food as a Restaurant
          </Link>
          <Link to="/login" className="bg-white text-green-600 border border-green-600 px-8 py-3 rounded-md text-lg font-medium hover:bg-green-50 transition">
            Claim Food as an NGO
          </Link>
        </div>
      </main>

      {/* Impact Statistics Section */}
      <section className="bg-white py-16 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-2xl font-bold text-center text-slate-900 mb-12">Our Platform's Impact</h3>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div className="p-6 bg-green-50 rounded-xl">
              <p className="text-4xl font-extrabold text-green-600 mb-2">
                {loading ? '...' : stats.totalDonations}
              </p>
              <p className="text-slate-600 font-medium">Total Donations</p>
            </div>
            
            <div className="p-6 bg-blue-50 rounded-xl">
              <p className="text-4xl font-extrabold text-blue-600 mb-2">
                {loading ? '...' : stats.successfulPickups}
              </p>
              <p className="text-slate-600 font-medium">Successful Pickups</p>
            </div>
            
            <div className="p-6 bg-amber-50 rounded-xl">
              <p className="text-4xl font-extrabold text-amber-600 mb-2">
                {loading ? '...' : stats.totalRestaurants}
              </p>
              <p className="text-slate-600 font-medium">Partner Restaurants</p>
            </div>
            
            <div className="p-6 bg-purple-50 rounded-xl">
              <p className="text-4xl font-extrabold text-purple-600 mb-2">
                {loading ? '...' : stats.totalNGOs}
              </p>
              <p className="text-slate-600 font-medium">Registered NGOs</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;