import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { Link } from 'react-router-dom';
import { Coffee, Calendar, MessageSquare, LogOut, LayoutDashboard, Grid } from 'lucide-react';
import api from '../../services/api';
import Loading from '../../components/Loading';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [stats, setStats] = useState({
    menuItems: 0,
    reservations: 0,
    messages: 0,
    pendingReservations: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [menuRes, rsvRes, msgRes] = await Promise.all([
          api.get('/menu'),
          api.get('/reservations'),
          api.get('/contact')
        ]);
        
        setStats({
          menuItems: menuRes.data.data.length,
          reservations: rsvRes.data.data.length,
          messages: msgRes.data.data.length,
          pendingReservations: rsvRes.data.data.filter(r => r.status === 'pending').length
        });
      } catch (error) {
        console.error('Failed to fetch stats', error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const Sidebar = () => (
    <div className="w-64 bg-white shadow-lg hidden md:block h-screen fixed top-0 left-0 z-10">
      <div className="p-6 border-b border-gray-100 text-center">
        <h2 className="text-2xl font-serif font-bold text-cafe-charcoal tracking-tight">sitNtalk</h2>
        <p className="text-xs text-cafe-caramel font-semibold uppercase mt-1">Admin Panel</p>
      </div>
      <nav className="p-4 space-y-2">
        <Link to="/admin/dashboard" className="flex items-center space-x-3 p-3 rounded-lg bg-cafe-charcoal text-cafe-cream">
          <LayoutDashboard size={20} /> <span>Dashboard</span>
        </Link>
        <Link to="/admin/menu" className="flex items-center space-x-3 p-3 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors">
          <Coffee size={20} /> <span>Menu Management</span>
        </Link>
        <Link to="/admin/reservations" className="flex items-center space-x-3 p-3 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors">
          <Calendar size={20} /> <span>Reservations</span>
        </Link>
        <Link to="/admin/messages" className="flex items-center space-x-3 p-3 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors">
          <MessageSquare size={20} /> <span>Messages</span>
        </Link>
      </nav>
      <div className="absolute bottom-0 w-full p-4 border-t border-gray-100">
        <div className="flex items-center space-x-3 p-3 mb-4 text-sm font-medium text-gray-700">
          <div className="w-8 h-8 rounded-full bg-cafe-beige flex items-center justify-center text-cafe-charcoal font-bold">
            {user?.name?.charAt(0) || 'A'}
          </div>
          <span>{user?.name || 'Admin'}</span>
        </div>
        <button onClick={logout} className="flex items-center space-x-3 p-3 w-full rounded-lg text-red-500 hover:bg-red-50 transition-colors">
          <LogOut size={20} /> <span>Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar />
      <div className="flex-1 md:ml-64 p-8 pt-20 md:pt-8">
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Dashboard Overview</h1>
            <p className="text-gray-500 mt-1">Welcome back, {user?.name}</p>
          </div>
          <button onClick={logout} className="md:hidden text-red-500 font-medium">Logout</button>
        </div>

        {loading ? <Loading /> : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Stat Cards */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-gray-500 font-medium">Total Menu Items</h3>
                <div className="p-2 bg-blue-50 text-blue-600 rounded-lg"><Coffee size={24} /></div>
              </div>
              <p className="text-3xl font-bold text-gray-900">{stats.menuItems}</p>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-gray-500 font-medium">Total Reservations</h3>
                <div className="p-2 bg-purple-50 text-purple-600 rounded-lg"><Calendar size={24} /></div>
              </div>
              <p className="text-3xl font-bold text-gray-900">{stats.reservations}</p>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-gray-500 font-medium">Pending Bookings</h3>
                <div className="p-2 bg-orange-50 text-orange-600 rounded-lg"><Calendar size={24} /></div>
              </div>
              <p className="text-3xl font-bold text-gray-900">{stats.pendingReservations}</p>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-gray-500 font-medium">Contact Messages</h3>
                <div className="p-2 bg-green-50 text-green-600 rounded-lg"><MessageSquare size={24} /></div>
              </div>
              <p className="text-3xl font-bold text-gray-900">{stats.messages}</p>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
