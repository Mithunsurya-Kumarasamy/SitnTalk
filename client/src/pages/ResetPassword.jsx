import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Button from '../components/Button';
import api from '../services/api';
import { useToast } from '../context/ToastContext';

const ResetPassword = () => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { token } = useParams();
  const navigate = useNavigate();
  const { addToast } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      addToast('Passwords do not match', 'error');
      return;
    }

    try {
      setLoading(true);
      const { data } = await api.put(`/auth/reset-password/${token}`, { password });
      
      if (data.success) {
        addToast('Password reset successful. Please login with your new password.', 'success');
        navigate('/login');
      }
    } catch (error) {
      addToast(error.response?.data?.message || 'Failed to reset password', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-cafe-charcoal flex items-center justify-center py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-cafe-caramel rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full relative z-10"
      >
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 md:p-12 shadow-2xl rounded-sm">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-serif font-bold text-cafe-cream mb-2">New Password</h2>
            <p className="text-cafe-beige/70 font-light text-sm">Create a new password for your account</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-xs font-semibold text-cafe-beige uppercase tracking-widest mb-2">New Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 text-white focus:outline-none focus:border-cafe-caramel focus:ring-1 focus:ring-cafe-caramel transition-colors rounded-none placeholder:text-white/50"
                placeholder="Enter new password"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-cafe-beige uppercase tracking-widest mb-2">Confirm New Password</label>
              <input
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 text-white focus:outline-none focus:border-cafe-caramel focus:ring-1 focus:ring-cafe-caramel transition-colors rounded-none placeholder:text-white/50"
                placeholder="Confirm new password"
              />
            </div>

            <div className="pt-4">
              <Button type="submit" variant="primary" className="w-full py-4 uppercase tracking-widest text-sm" disabled={loading}>
                {loading ? 'Resetting...' : 'Reset Password'}
              </Button>
            </div>
          </form>
        </div>
      </motion.div>
    </div>
  );
};

export default ResetPassword;
