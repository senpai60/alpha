import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import AuthLayout from '../layouts/AuthLayout';
import Button from '../components/Button';
import Loader from '../components/Loader';
import Avatar from '../components/Avatar';
import { IoMailOutline, IoLockClosedOutline, IoPersonOutline } from 'react-icons/io5';

const Signup = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [avatar, setAvatar] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  
  const { signup } = useAuth();
  const { showToast } = useApp();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!username.trim() || !email.trim() || !password.trim()) {
      showToast('Please fill in all details.', 'warning');
      return;
    }

    if (password !== confirmPassword) {
      showToast('Passwords do not match.', 'danger');
      return;
    }

    try {
      setIsLoading(true);
      await signup(username, email, password, avatar);
      showToast('Account created successfully!', 'success');
      navigate('/dashboard');
    } catch (err) {
      showToast('Registration failed.', 'danger');
    } finally {
      setIsLoading(false);
    }
  };

  const handleAvatarChange = (imgData) => {
    setAvatar(imgData);
    showToast('Profile picture preview loaded.', 'success');
  };

  return (
    <AuthLayout>
      <div className="glass rounded-mentor border border-white/10 p-8 shadow-2xl relative">
        {/* Header */}
        <div className="text-center space-y-2 mb-6">
          <h2 className="text-2xl font-bold text-white">Create Account</h2>
          <p className="text-xs text-mentor-text-secondary">Begin your social intelligence journey today</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Avatar Upload UI */}
          <div className="flex flex-col items-center space-y-2 py-2">
            <Avatar 
              src={avatar} 
              name={username || 'New User'} 
              size="lg" 
              editable={true} 
              onImageChange={handleAvatarChange} 
            />
            <span className="text-[10px] font-semibold text-mentor-text-secondary">
              Upload profile picture (optional)
            </span>
          </div>

          {/* Username */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-mentor-text-secondary">Username</label>
            <div className="relative flex items-center">
              <IoPersonOutline className="absolute left-3.5 w-4 h-4 text-zinc-500 pointer-events-none" />
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="juliansmith"
                className="w-full pl-10 pr-4 py-2 text-sm bg-zinc-900 border border-white/5 focus:border-mentor-accent/40 rounded-mentor text-mentor-text focus:outline-none transition-all placeholder:text-zinc-600"
                required
              />
            </div>
          </div>

          {/* Email */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-mentor-text-secondary">Email Address</label>
            <div className="relative flex items-center">
              <IoMailOutline className="absolute left-3.5 w-4 h-4 text-zinc-500 pointer-events-none" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="julian@powermentor.ai"
                className="w-full pl-10 pr-4 py-2 text-sm bg-zinc-900 border border-white/5 focus:border-mentor-accent/40 rounded-mentor text-mentor-text focus:outline-none transition-all placeholder:text-zinc-600"
                required
              />
            </div>
          </div>

          {/* Password */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-mentor-text-secondary">Password</label>
            <div className="relative flex items-center">
              <IoLockClosedOutline className="absolute left-3.5 w-4 h-4 text-zinc-500 pointer-events-none" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full pl-10 pr-4 py-2 text-sm bg-zinc-900 border border-white/5 focus:border-mentor-accent/40 rounded-mentor text-mentor-text focus:outline-none transition-all placeholder:text-zinc-600"
                required
              />
            </div>
          </div>

          {/* Confirm Password */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-mentor-text-secondary">Confirm Password</label>
            <div className="relative flex items-center">
              <IoLockClosedOutline className="absolute left-3.5 w-4 h-4 text-zinc-500 pointer-events-none" />
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full pl-10 pr-4 py-2 text-sm bg-zinc-900 border border-white/5 focus:border-mentor-accent/40 rounded-mentor text-mentor-text focus:outline-none transition-all placeholder:text-zinc-600"
                required
              />
            </div>
          </div>

          {/* Submit */}
          <div className="pt-2">
            <Button
              type="submit"
              disabled={isLoading}
              className="w-full py-3"
            >
              {isLoading ? <Loader className="w-5 h-5" /> : 'Create Account'}
            </Button>
          </div>
        </form>

        {/* Navigation bottom */}
        <div className="text-center mt-6 text-xs text-mentor-text-secondary">
          Already have an account?{' '}
          <Link to="/login" className="font-bold text-mentor-accent hover:underline">
            Log In
          </Link>
        </div>
      </div>
    </AuthLayout>
  );
};

export default Signup;
