import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authAPI, setAuth } from '../api';

export default function Login() {
  const nav = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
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
      console.log('Attempting login for:', form.email);
      
      const response = await authAPI.login(form);
      
      if (response.success) {
        console.log('Login successful:', response.data.user);
        
        // Store auth data
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('name', response.data.user.name);
        localStorage.setItem('user', JSON.stringify(response.data.user));
        
        // Set auth header
        setAuth(response.data.token);
        
        // Navigate to dashboard
        nav('/');
      } else {
        setError(response.message || 'Login failed');
      }
      
    } catch (error) {
      console.error('Login error:', error);
      
      if (error.response?.data?.message) {
        setError(error.response.data.message);
      } else if (error.response?.data?.success === false) {
        setError(error.response.data.message);
      } else {
        setError('Login failed. Please check your connection and try again.');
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
          <h2 className="text-2xl font-bold text-center text-gray-700">Welcome Back</h2>
          {error && <div className="text-red-500 text-sm text-center bg-red-50 p-3 rounded-lg">{error}</div>}
          
          <div className="space-y-4">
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
              placeholder="Password" 
              type="password" 
              name="password"
              value={form.password} 
              onChange={handleInputChange}
              required
              disabled={loading}
            />
          </div>
          
          <button 
            type="submit"
            className="btn bg-blue-500 text-white w-full hover:bg-blue-600 text-lg py-3 disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={loading}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
          
          <div className="text-center text-sm text-gray-600">
            Don't have an account? <Link to="/signup" className="text-blue-600 hover:underline font-semibold">Sign up</Link>
          </div>
        </form>
      </div>
    </div>
  );
}
