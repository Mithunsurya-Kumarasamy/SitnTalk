import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Button from '../components/Button';
import api from '../services/api';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [demoToken, setDemoToken] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setMessage('');
      setDemoToken('');
      const { data } = await api.post('/auth/forgot-password', { email });
      if (data.success) {
        setMessage(data.message);
        if (data.demoToken) {
          setDemoToken(data.demoToken);
        }
      }
    } catch (error) {
      setMessage(error.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center" 
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=1920&auto=format&fit=crop)' }}
      >
        <div className="absolute inset-0 bg-black/70 backdrop-blur-sm"></div>
      </div>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full relative z-10"
      >
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 md:p-12 shadow-2xl rounded-sm">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-serif font-bold text-cafe-cream mb-2">Reset Password</h2>
            <p className="text-cafe-beige/70 font-light text-sm">Enter your email to receive a reset link</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-xs font-semibold text-cafe-beige uppercase tracking-widest mb-2">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 text-white focus:outline-none focus:border-cafe-caramel focus:ring-1 focus:ring-cafe-caramel transition-colors rounded-none placeholder:text-white/50"
                placeholder="Enter your email"
              />
            </div>

            <div className="pt-2">
              <Button type="submit" variant="primary" className="w-full py-4 uppercase tracking-widest text-sm" disabled={loading}>
                {loading ? 'Processing...' : 'Request Reset'}
              </Button>
            </div>
          </form>

          {message && (
            <div className="mt-6 p-4 bg-white/10 border border-cafe-caramel/50 rounded-sm text-center">
              <p className="text-cafe-cream text-sm">{message}</p>
              {demoToken && (
                <div className="mt-4 break-all text-xs text-cafe-caramel bg-black/30 p-3 rounded">
                  <span className="block text-white mb-2 uppercase tracking-widest text-[10px]">Demo Reset Link:</span>
                  <Link to={`/reset-password/${demoToken}`} className="underline hover:text-white transition-colors">
                    {window.location.origin}/reset-password/{demoToken}
                  </Link>
                </div>
              )}
            </div>
          )}

          <div className="mt-8 text-center border-t border-white/10 pt-6">
            <p className="text-sm text-cafe-beige/70">
              Remember your password?{' '}
              <Link to="/login" className="text-cafe-caramel hover:text-white font-medium transition-colors">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ForgotPassword;
