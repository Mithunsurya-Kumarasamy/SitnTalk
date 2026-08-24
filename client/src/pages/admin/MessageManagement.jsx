import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { LayoutDashboard, Coffee, Calendar, MessageSquare, LogOut, Trash2, Mail } from 'lucide-react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import Loading from '../../components/Loading';

const MessageManagement = () => {
  const { logout } = useAuth();
  const { addToast } = useToast();
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchMessages = async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/contact');
      setMessages(data.data);
    } catch (err) {
      addToast('Failed to load messages', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this message?')) {
      try {
        await api.delete(`/contact/${id}`);
        addToast('Message deleted successfully', 'success');
        fetchMessages();
      } catch (error) {
        addToast('Failed to delete message', 'error');
      }
    }
  };

  const Sidebar = () => (
    <div className="w-64 bg-white shadow-lg hidden md:block h-screen fixed top-0 left-0 z-10">
      <div className="p-6 border-b border-gray-100 text-center">
        <h2 className="text-2xl font-serif font-bold text-cafe-charcoal tracking-tight">sitNtalk</h2>
        <p className="text-xs text-cafe-caramel font-semibold uppercase mt-1">Admin Panel</p>
      </div>
      <nav className="p-4 space-y-2">
        <Link to="/admin/dashboard" className="flex items-center space-x-3 p-3 rounded-md text-gray-600 hover:bg-gray-100 transition-colors">
          <LayoutDashboard size={20} /> <span>Dashboard</span>
        </Link>
        <Link to="/admin/menu" className="flex items-center space-x-3 p-3 rounded-md text-gray-600 hover:bg-gray-100 transition-colors">
          <Coffee size={20} /> <span>Menu Management</span>
        </Link>
        <Link to="/admin/reservations" className="flex items-center space-x-3 p-3 rounded-md text-gray-600 hover:bg-gray-100 transition-colors">
          <Calendar size={20} /> <span>Reservations</span>
        </Link>
        <Link to="/admin/messages" className="flex items-center space-x-3 p-3 rounded-md bg-cafe-charcoal text-cafe-cream">
          <MessageSquare size={20} /> <span>Messages</span>
        </Link>
      </nav>
      <div className="absolute bottom-0 w-full p-4 border-t border-gray-100">
        <button onClick={logout} className="flex items-center space-x-3 p-3 w-full rounded-md text-red-500 hover:bg-red-50 transition-colors">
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
          <h1 className="text-3xl font-bold text-gray-900">Contact Messages</h1>
        </div>

        {loading ? <Loading /> : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {messages.map((msg) => (
              <div key={msg._id} className="bg-white rounded-md shadow-sm border border-gray-100 p-6 relative">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-lg">
                      {msg.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{msg.name}</h3>
                      <p className="text-xs text-gray-500">{new Date(msg.createdAt).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <button onClick={() => handleDelete(msg._id)} className="text-gray-400 hover:text-red-500 transition-colors">
                    <Trash2 size={18} />
                  </button>
                </div>
                
                <div className="mb-4 text-sm text-gray-600">
                  <div className="flex items-center gap-2 mb-1">
                    <Mail size={14} /> <a href={`mailto:${msg.email}`} className="hover:text-blue-600 hover:underline">{msg.email}</a>
                  </div>
                  <div className="flex items-center gap-2">
                    <LogOut size={14} className="rotate-90" /> {msg.phone}
                  </div>
                </div>

                <div className="bg-gray-50 p-4 rounded-md text-gray-700 text-sm italic">
                  "{msg.message}"
                </div>
              </div>
            ))}
            {messages.length === 0 && (
              <div className="col-span-full bg-white rounded-md shadow-sm border border-gray-100 p-12 text-center text-gray-500">
                No contact messages found.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default MessageManagement;
