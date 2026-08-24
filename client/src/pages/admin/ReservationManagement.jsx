import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { LayoutDashboard, Coffee, Calendar, MessageSquare, LogOut, Check, X as XIcon, Trash2 } from 'lucide-react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import Loading from '../../components/Loading';

const ReservationManagement = () => {
  const { logout, user } = useAuth();
  const { addToast } = useToast();
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchReservations = async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/reservations');
      setReservations(data.data);
    } catch (err) {
      addToast('Failed to load reservations', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReservations();
  }, []);

  const handleUpdateStatus = async (id, status) => {
    try {
      await api.put(`/reservations/${id}`, { status });
      addToast(`Reservation marked as ${status}`, 'success');
      fetchReservations();
    } catch (error) {
      addToast('Failed to update status', 'error');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this reservation?')) {
      try {
        await api.delete(`/reservations/${id}`);
        addToast('Reservation deleted successfully', 'success');
        fetchReservations();
      } catch (error) {
        addToast('Failed to delete reservation', 'error');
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
        <Link to="/admin/dashboard" className="flex items-center space-x-3 p-3 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors">
          <LayoutDashboard size={20} /> <span>Dashboard</span>
        </Link>
        <Link to="/admin/menu" className="flex items-center space-x-3 p-3 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors">
          <Coffee size={20} /> <span>Menu Management</span>
        </Link>
        <Link to="/admin/reservations" className="flex items-center space-x-3 p-3 rounded-lg bg-cafe-charcoal text-cafe-cream">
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

  const getStatusBadge = (status) => {
    switch (status) {
      case 'pending': return <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs font-medium">Pending</span>;
      case 'confirmed': return <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">Confirmed</span>;
      case 'cancelled': return <span className="px-2 py-1 bg-red-100 text-red-800 rounded-full text-xs font-medium">Cancelled</span>;
      case 'completed': return <span className="px-2 py-1 bg-gray-100 text-gray-800 rounded-full text-xs font-medium">Completed</span>;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar />
      <div className="flex-1 md:ml-64 p-8 pt-20 md:pt-8">
        <div className="mb-8 flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-900">Reservations</h1>
        </div>

        {loading ? <Loading /> : (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100 text-gray-500 text-sm">
                    <th className="p-4 font-medium">Customer</th>
                    <th className="p-4 font-medium">Contact</th>
                    <th className="p-4 font-medium">Date & Time</th>
                    <th className="p-4 font-medium">Guests</th>
                    <th className="p-4 font-medium">Status</th>
                    <th className="p-4 font-medium text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-sm">
                  {reservations.map((r) => (
                    <tr key={r._id} className="hover:bg-gray-50 transition-colors">
                      <td className="p-4">
                        <div className="font-medium text-gray-900">{r.name}</div>
                        {r.specialRequest && <div className="text-xs text-gray-500 mt-1 truncate max-w-[150px]">Note: {r.specialRequest}</div>}
                      </td>
                      <td className="p-4">
                        <div className="text-gray-900">{r.phone}</div>
                        <div className="text-xs text-gray-500">{r.email}</div>
                      </td>
                      <td className="p-4">
                        <div className="text-gray-900">{r.date}</div>
                        <div className="text-gray-500">{r.time}</div>
                      </td>
                      <td className="p-4 text-gray-900">{r.guests}</td>
                      <td className="p-4">{getStatusBadge(r.status)}</td>
                      <td className="p-4 flex items-center justify-end gap-2">
                        {r.status === 'pending' && (
                          <>
                            <button onClick={() => handleUpdateStatus(r._id, 'confirmed')} className="p-1.5 bg-green-50 text-green-600 rounded hover:bg-green-100" title="Confirm">
                              <Check size={16} />
                            </button>
                            <button onClick={() => handleUpdateStatus(r._id, 'cancelled')} className="p-1.5 bg-red-50 text-red-600 rounded hover:bg-red-100" title="Cancel">
                              <XIcon size={16} />
                            </button>
                          </>
                        )}
                        {r.status === 'confirmed' && (
                          <button onClick={() => handleUpdateStatus(r._id, 'completed')} className="p-1.5 bg-gray-50 text-gray-600 rounded hover:bg-gray-100" title="Mark Completed">
                            <Check size={16} />
                          </button>
                        )}
                        <button onClick={() => handleDelete(r._id)} className="p-1.5 text-red-600 hover:bg-red-50 rounded ml-2 transition-colors">
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {reservations.length === 0 && (
                    <tr>
                      <td colSpan="6" className="p-8 text-center text-gray-500">No reservations found.</td>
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

export default ReservationManagement;
