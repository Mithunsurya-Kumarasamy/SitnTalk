import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { LayoutDashboard, Coffee, Calendar, MessageSquare, LogOut, Plus, Edit, Trash2, Check, X as XIcon } from 'lucide-react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import Loading from '../../components/Loading';
import Button from '../../components/Button';

const MenuManagement = () => {
  const { logout, user } = useAuth();
  const { addToast } = useToast();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchMenu = async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/menu');
      setItems(data.data);
    } catch (err) {
      addToast('Failed to load menu items', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMenu();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      try {
        await api.delete(`/menu/${id}`);
        addToast('Item deleted successfully', 'success');
        fetchMenu();
      } catch (error) {
        addToast('Failed to delete item', 'error');
      }
    }
  };

  const toggleStatus = async (item, field) => {
    try {
      await api.put(`/menu/${item._id}`, { [field]: !item[field] });
      addToast(`Item ${field} status updated`, 'success');
      fetchMenu();
    } catch (error) {
      addToast('Failed to update status', 'error');
    }
  };

  const Sidebar = () => (
    <div className="w-64 bg-white shadow-lg hidden md:block h-screen fixed top-0 left-0 z-10">
      <div className="p-6 border-b border-gray-100 text-center">
        <h2 className="text-2xl font-serif font-bold text-cafe-charcoal tracking-tight">sitNtalk</h2>
        <p className="text-xs text-cafe-caramel font-semibold uppercase mt-1">Admin Panel</p>
      </div>
      <nav className="p-4 space-y-2">
        <Link to="/admin/dashboard" className="flex items-center space-x-3 p-3 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors">
          <LayoutDashboard size={20} /> <span>Dashboard</span>
        </Link>
        <Link to="/admin/menu" className="flex items-center space-x-3 p-3 rounded-lg bg-cafe-charcoal text-cafe-cream">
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
          <h1 className="text-3xl font-bold text-gray-900">Menu Management</h1>
          <Button variant="primary" className="text-sm px-4 py-2 flex items-center gap-2">
            <Plus size={16} /> Add Item
          </Button>
        </div>

        {loading ? <Loading /> : (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100 text-gray-500 text-sm">
                    <th className="p-4 font-medium">Image</th>
                    <th className="p-4 font-medium">Name</th>
                    <th className="p-4 font-medium">Category</th>
                    <th className="p-4 font-medium">Price</th>
                    <th className="p-4 font-medium text-center">Available</th>
                    <th className="p-4 font-medium text-center">Featured</th>
                    <th className="p-4 font-medium text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-sm">
                  {items.map((item) => (
                    <tr key={item._id} className="hover:bg-gray-50 transition-colors">
                      <td className="p-4">
                        {item.image ? (
                          <img src={item.image} alt={item.name} className="w-12 h-12 rounded-lg object-cover" />
                        ) : (
                          <div className="w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center text-gray-400">
                            <Coffee size={20} />
                          </div>
                        )}
                      </td>
                      <td className="p-4 font-medium text-gray-900">{item.name}</td>
                      <td className="p-4 text-gray-600">{item.category}</td>
                      <td className="p-4 text-gray-900 font-medium">₹{item.price}</td>
                      <td className="p-4 text-center">
                        <button onClick={() => toggleStatus(item, 'available')} className={`p-1.5 rounded-full ${item.available ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                          {item.available ? <Check size={16} /> : <XIcon size={16} />}
                        </button>
                      </td>
                      <td className="p-4 text-center">
                        <button onClick={() => toggleStatus(item, 'featured')} className={`p-1.5 rounded-full ${item.featured ? 'bg-yellow-100 text-yellow-600' : 'bg-gray-100 text-gray-400'}`}>
                          <Check size={16} />
                        </button>
                      </td>
                      <td className="p-4 flex items-center justify-end gap-2">
                        <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                          <Edit size={18} />
                        </button>
                        <button onClick={() => handleDelete(item._id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                          <Trash2 size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {items.length === 0 && (
                    <tr>
                      <td colSpan="7" className="p-8 text-center text-gray-500">No menu items found.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MenuManagement;
