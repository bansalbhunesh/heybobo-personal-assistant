import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authAPI, setAuth } from '../api';

export default function Signup() {
  const nav = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      console.log('Attempting registration for:', form.email);
      console.log('Form data:', form);
      console.log('API URL:', import.meta.env.VITE_API_URL || 'http://localhost:3001');
      
      const response = await authAPI.register(form);
      console.log('Registration response:', response);
      
      if (response.success) {
        console.log('Registration successful:', response.data.user);
        
        // Store auth data
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('name', response.data.user.name);
        localStorage.setItem('user', JSON.stringify(response.data.user));
        
        // Set auth header
        setAuth(response.data.token);
        
        // Navigate to dashboard
        nav('/');
      } else {
        console.log('Registration failed:', response.message);
        setError(response.message || 'Registration failed');
      }
      
    } catch (error) {
      console.error('Registration error:', error);
      console.error('Error details:', {
        message: error.message,
        response: error.response,
        request: error.request,
        config: error.config
      });
      
      if (error.response?.data?.message) {
        setError(error.response.data.message);
      } else if (error.response?.data?.success === false) {
        setError(error.response.data.message);
      } else if (error.message === 'Network Error') {
        setError('Cannot connect to server. Please check if the backend is running.');
      } else {
        setError('Registration failed. Please check your connection and try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        {/* Logo/Brand */}
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">🤖</div>
          <h1 className="text-3xl font-bold text-blue-900">Hey Bobo</h1>
          <p className="text-gray-600">Your Personal Assistant</p>
        </div>

        <form onSubmit={handleSubmit} className="card space-y-6">
          <h2 className="text-2xl font-bold text-center text-gray-700">Create Account</h2>
          {error && <div className="text-red-500 text-sm text-center bg-red-50 p-3 rounded-lg">{error}</div>}
          
          <div className="space-y-4">
            <input 
              className="input" 
              placeholder="Full Name" 
              name="name"
              value={form.name} 
              onChange={handleInputChange}
              required
              disabled={loading}
            />
            <input 
              className="input" 
              placeholder="Email" 
              type="email"
              name="email"
              value={form.email} 
              onChange={handleInputChange}
              required
              disabled={loading}
            />
            <input 
              className="input" 
              placeholder="Password (min 6 characters)" 
              type="password" 
              name="password"
              value={form.password} 
              onChange={handleInputChange}
              required
              minLength="6"
              disabled={loading}
            />
          </div>
          
          <button 
            type="submit"
            className="btn bg-green-500 text-white w-full hover:bg-green-600 text-lg py-3 disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={loading}
          >
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>
          
          <div className="text-center text-sm text-gray-600">
            Already have an account? <Link to="/login" className="text-blue-600 hover:underline font-semibold">Login</Link>
          </div>
        </form>
      </div>
    </div>
  );
}
