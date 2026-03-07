import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  // Form State
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    role: 'RESTAURANT', // Default role for registration
    phone: '',
    address: '',
    // Mocking coordinates for simplicity in registration
    latitude: 13.0827, 
    longitude: 80.2707, 
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isLogin) {
        // Login API Call
        const response = await api.post('/auth/login', {
          email: formData.email,
          password: formData.password,
        });
        
        login(response.data); // Update global context & localStorage
        redirectUser(response.data.role);

      } else {
        // Registration API Call
        const response = await api.post('/auth/register', formData);
        
        login(response.data);
        redirectUser(response.data.role);
      }
    } catch (err) {
      // Handle Spring Security error responses
      if (err.response && err.response.status === 403) {
        setError("Account disabled. An admin must approve your registration.");
      } else {
        setError(err.response?.data?.message || "Authentication failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const redirectUser = (role) => {
    if (role === 'RESTAURANT') navigate('/restaurant');
    else if (role === 'NGO') navigate('/ngo');
    else if (role === 'ADMIN') navigate('/admin');
    else navigate('/');
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8 rounded-xl bg-white p-10 shadow-lg">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-slate-900">
            {isLogin ? 'Sign in to your account' : 'Create an account'}
          </h2>
        </div>
        
        {error && (
          <div className="rounded-md bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4 rounded-md shadow-sm">
            
            {/* Registration Only Fields */}
            {!isLogin && (
              <>
                <div>
                  <label className="sr-only" htmlFor="name">Name</label>
                  <input id="name" name="name" type="text" required={!isLogin} className="relative block w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 placeholder-slate-500 focus:z-10 focus:border-green-500 focus:outline-none focus:ring-green-500 sm:text-sm" placeholder="Organization Name" value={formData.name} onChange={handleChange} />
                </div>
                <div>
                  <label className="sr-only" htmlFor="role">Role</label>
                  <select id="role" name="role" className="relative block w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 focus:z-10 focus:border-green-500 focus:outline-none focus:ring-green-500 sm:text-sm" value={formData.role} onChange={handleChange}>
                    <option value="RESTAURANT">Restaurant (Donor)</option>
                    <option value="NGO">NGO (Receiver)</option>
                  </select>
                </div>
                <div>
                  <label className="sr-only" htmlFor="phone">Phone</label>
                  <input id="phone" name="phone" type="text" className="relative block w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 placeholder-slate-500 focus:z-10 focus:border-green-500 focus:outline-none focus:ring-green-500 sm:text-sm" placeholder="Phone Number" value={formData.phone} onChange={handleChange} />
                </div>
                <div>
                  <label className="sr-only" htmlFor="address">Address</label>
                  <input id="address" name="address" type="text" className="relative block w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 placeholder-slate-500 focus:z-10 focus:border-green-500 focus:outline-none focus:ring-green-500 sm:text-sm" placeholder="Full Address" value={formData.address} onChange={handleChange} />
                </div>
              </>
            )}

            {/* Always Visible Fields (Login & Register) */}
            <div>
              <label className="sr-only" htmlFor="email-address">Email address</label>
              <input id="email-address" name="email" type="email" autoComplete="email" required className="relative block w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 placeholder-slate-500 focus:z-10 focus:border-green-500 focus:outline-none focus:ring-green-500 sm:text-sm" placeholder="Email address" value={formData.email} onChange={handleChange} />
            </div>
            <div>
              <label className="sr-only" htmlFor="password">Password</label>
              <input id="password" name="password" type="password" autoComplete="current-password" required className="relative block w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 placeholder-slate-500 focus:z-10 focus:border-green-500 focus:outline-none focus:ring-green-500 sm:text-sm" placeholder="Password" value={formData.password} onChange={handleChange} />
            </div>
          </div>

          <div>
            <button type="submit" disabled={loading} className="group relative flex w-full justify-center rounded-md border border-transparent bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:opacity-50">
              {loading ? 'Processing...' : isLogin ? 'Sign In' : 'Register'}
            </button>
          </div>
        </form>

        <div className="text-center">
          <button type="button" onClick={() => { setIsLogin(!isLogin); setError(''); }} className="text-sm font-medium text-green-600 hover:text-green-500">
            {isLogin ? "Don't have an account? Register here." : "Already have an account? Sign in."}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Auth;