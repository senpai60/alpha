import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import AuthLayout from '../layouts/AuthLayout';
import Button from '../components/Button';
import Loader from '../components/Loader';
import { IoMailOutline, IoLockClosedOutline, IoLogoGoogle } from 'react-icons/io5';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const { showToast } = useApp();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      showToast('Please fill in all credentials.', 'warning');
      return;
    }

    try {
      setIsLoading(true);
      await login(email, password);
      showToast('Logged in successfully.', 'success');
      navigate('/dashboard');
    } catch (err) {
      showToast('Authentication failed. Check your password.', 'danger');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    showToast('Redirecting to Google OAuth...', 'info');
    setIsLoading(true);
    setTimeout(() => {
      login('google-user@powermentor.ai', 'googleoauth');
      setIsLoading(false);
      showToast('Logged in with Google.', 'success');
      navigate('/dashboard');
    }, 1000);
  };

  return (
    <AuthLayout>
      <div className="glass rounded-mentor border border-white/10 p-8 shadow-2xl relative">
        {/* Header */}
        <div className="text-center space-y-2 mb-6">
          <h2 className="text-2xl font-bold text-white">Welcome Back</h2>
          <p className="text-xs text-mentor-text-secondary">Enter your credentials to access your coaching profile</p>
        </div>

        {/* Google OAuth Button */}
        <button
          onClick={handleGoogleLogin}
          type="button"
          className="w-full flex items-center justify-center space-x-2 py-3 rounded-mentor bg-[#181818] border border-white/5 hover:bg-zinc-800 text-xs font-semibold text-mentor-text transition-all cursor-pointer"
        >
          <IoLogoGoogle className="w-4 h-4 text-rose-500" />
          <span>Continue with Google</span>
        </button>

        {/* Divider */}
        <div className="relative my-6 flex items-center justify-center">
          <hr className="w-full border-white/5" />
          <span className="absolute px-3 bg-[#0c0c0c] text-[10px] uppercase font-bold text-zinc-600 select-none">
            Or Email
          </span>
        </div>

        {/* Email form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email field */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-mentor-text-secondary">Email Address</label>
            <div className="relative flex items-center">
              <IoMailOutline className="absolute left-3.5 w-4 h-4 text-zinc-500 pointer-events-none" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="julian@powermentor.ai"
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-zinc-900 border border-white/5 focus:border-mentor-accent/40 rounded-mentor text-mentor-text focus:outline-none transition-all placeholder:text-zinc-600"
                required
              />
            </div>
          </div>

          {/* Password field */}
          <div className="space-y-1">
            <div className="flex justify-between items-center">
              <label className="text-xs font-semibold text-mentor-text-secondary">Password</label>
              <Link 
                to="/forgot-password" 
                onClick={(e) => { e.preventDefault(); showToast('Reset instructions sent if email exists.', 'info'); }}
                className="text-[10px] font-bold text-mentor-accent hover:underline"
              >
                Forgot Password?
              </Link>
            </div>
            <div className="relative flex items-center">
              <IoLockClosedOutline className="absolute left-3.5 w-4 h-4 text-zinc-500 pointer-events-none" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-zinc-900 border border-white/5 focus:border-mentor-accent/40 rounded-mentor text-mentor-text focus:outline-none transition-all placeholder:text-zinc-600"
                required
              />
            </div>
          </div>

          {/* Submit button */}
          <div className="pt-2">
            <Button
              type="submit"
              disabled={isLoading}
              className="w-full py-3"
            >
              {isLoading ? <Loader className="w-5 h-5" /> : 'Sign In'}
            </Button>
          </div>
        </form>

        {/* Navigation bottom */}
        <div className="text-center mt-6 text-xs text-mentor-text-secondary">
          Don't have an account?{' '}
          <Link to="/signup" className="font-bold text-mentor-accent hover:underline">
            Sign Up
          </Link>
        </div>
      </div>
    </AuthLayout>
  );
};

export default Login;
