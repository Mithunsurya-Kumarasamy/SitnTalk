import React, { useState } from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import Button from '../components/Button';
import { useToast } from '../context/ToastContext';
import api from '../services/api';

const Reservation = () => {
  const { addToast } = useToast();
  const [loading, setLoading] = useState(false);
  const [stage, setStage] = useState('form'); // 'form', 'payment', 'success'
  const [reservationData, setReservationData] = useState(null);
  
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    date: '',
    time: '',
    guests: 1,
    specialRequest: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (formData.guests < 1) {
      addToast('Number of guests must be at least 1', 'error');
      return;
    }

    try {
      setLoading(true);
      const { data } = await api.post('/reservations', formData);
      
      if (data.success) {
        setReservationData(data.data);
        setStage('payment');
        addToast('Reservation created! Please complete payment to confirm.', 'success');
      }
    } catch (error) {
      addToast(error.response?.data?.message || 'Something went wrong. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoPayment = async () => {
    try {
      setLoading(true);
      const { data } = await api.post(`/reservations/${reservationData._id}/payment`);
      
      if (data.success) {
        setReservationData(data.data);
        setStage('success');
        addToast('Payment successful! Reservation confirmed.', 'success');
      }
    } catch (error) {
      addToast(error.response?.data?.message || 'Payment failed. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  if (stage === 'success' && reservationData) {
    return (
      <div className="min-h-screen pt-24 pb-20 flex items-center justify-center relative overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center" 
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=1920&auto=format&fit=crop)' }}
        >
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm"></div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative z-10 max-w-2xl w-full bg-white p-10 md:p-12 rounded-sm shadow-xl"
        >
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-cafe-charcoal mb-4">Reservation Confirmed</h2>
            <p className="text-gray-600">Your table is waiting for you.</p>
          </div>

          <div className="bg-gray-50 border border-gray-100 p-6 rounded-sm mb-8">
            <div className="grid grid-cols-2 gap-y-4 text-sm">
              <div className="text-gray-500 uppercase tracking-wider text-xs">Booking ID</div>
              <div className="font-semibold text-right">{reservationData.bookingId}</div>
              
              <div className="text-gray-500 uppercase tracking-wider text-xs">Reference No.</div>
              <div className="font-semibold text-right">{reservationData.referenceNumber}</div>
              
              <div className="text-gray-500 uppercase tracking-wider text-xs">Date & Time</div>
              <div className="font-semibold text-right">{reservationData.date} at {reservationData.time}</div>
              
              <div className="text-gray-500 uppercase tracking-wider text-xs">Guests</div>
              <div className="font-semibold text-right">{reservationData.guests} People</div>
              
              <div className="text-gray-500 uppercase tracking-wider text-xs">Payment Status</div>
              <div className="text-right">
                <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded font-semibold tracking-wider uppercase">
                  {reservationData.paymentStatus}
                </span>
              </div>
            </div>
          </div>

          <div className="flex justify-center">
            <Button to="/" variant="secondary" className="w-full text-center py-4 uppercase tracking-widest text-sm">Back to Home</Button>
          </div>
        </motion.div>
      </div>
    );
  }

  if (stage === 'payment' && reservationData) {
    return (
      <div className="pt-24 min-h-screen bg-cafe-cream px-4 sm:px-6 lg:px-8 pb-20 flex items-center justify-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full bg-white p-8 md:p-12 rounded-sm shadow-xl"
        >
          <div className="text-center mb-8">
            <h2 className="text-2xl font-serif font-bold text-cafe-charcoal mb-2">Demo Payment Gateway</h2>
            <p className="text-sm text-gray-500 bg-yellow-50 p-3 rounded border border-yellow-200">
              This is a simulated payment gateway. No real transaction will occur.
            </p>
          </div>

          <div className="space-y-6 mb-8">
            <div className="flex justify-between border-b border-gray-100 pb-4">
              <span className="text-gray-600">Reservation Deposit</span>
              <span className="font-bold">₹500.00</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Total</span>
              <span className="font-bold text-lg">₹500.00</span>
            </div>
          </div>

          <Button 
            onClick={handleDemoPayment} 
            variant="primary" 
            className="w-full py-4 text-center uppercase tracking-widest text-sm"
            disabled={loading}
          >
            {loading ? 'Processing...' : 'Simulate Payment'}
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-20 relative overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center" 
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=1920&auto=format&fit=crop)' }}
      >
        <div className="absolute inset-0 bg-black/70 backdrop-blur-sm"></div>
      </div>
      
      <div className="max-w-7xl mx-auto relative z-10 px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Save Yourself a Seat." subtitle="Reservations" className="mt-10 !mb-4 text-white" />
        <p className="text-center text-lg text-cafe-beige mb-12 max-w-2xl mx-auto">
          Good conversations deserve a good table. Fill out the form below to request a reservation.
        </p>

        <div className="max-w-3xl mx-auto bg-black/40 backdrop-blur-md p-8 md:p-12 rounded-sm shadow-2xl border border-white/10">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Form Fields as before */}
              <div>
                <label className="block text-xs font-semibold text-cafe-beige uppercase tracking-widest mb-2">Full Name *</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full min-h-[48px] px-4 py-3 rounded-none border border-white/20 focus:outline-none focus:border-cafe-caramel focus:ring-1 focus:ring-cafe-caramel transition-colors bg-white/10 focus:bg-white/20 text-white placeholder:text-white/50"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-cafe-beige uppercase tracking-widest mb-2">Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full min-h-[48px] px-4 py-3 rounded-none border border-white/20 focus:outline-none focus:border-cafe-caramel focus:ring-1 focus:ring-cafe-caramel transition-colors bg-white/10 focus:bg-white/20 text-white placeholder:text-white/50"
                  placeholder="+91 98765 43210"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-cafe-beige uppercase tracking-widest mb-2">Email Address *</label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full min-h-[48px] px-4 py-3 rounded-none border border-white/20 focus:outline-none focus:border-cafe-caramel focus:ring-1 focus:ring-cafe-caramel transition-colors bg-white/10 focus:bg-white/20 text-white placeholder:text-white/50"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-cafe-beige uppercase tracking-widest mb-2">Date *</label>
                <input
                  type="date"
                  name="date"
                  required
                  value={formData.date}
                  onChange={handleChange}
                  className="w-full min-h-[48px] px-4 py-3 rounded-none border border-white/20 focus:outline-none focus:border-cafe-caramel focus:ring-1 focus:ring-cafe-caramel transition-colors bg-white/10 focus:bg-white/20 text-white placeholder:text-white/50 [color-scheme:dark]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-cafe-beige uppercase tracking-widest mb-2">Time *</label>
                <input
                  type="time"
                  name="time"
                  required
                  value={formData.time}
                  onChange={handleChange}
                  className="w-full min-h-[48px] px-4 py-3 rounded-none border border-white/20 focus:outline-none focus:border-cafe-caramel focus:ring-1 focus:ring-cafe-caramel transition-colors bg-white/10 focus:bg-white/20 text-white placeholder:text-white/50 [color-scheme:dark]"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-cafe-beige uppercase tracking-widest mb-2">Number of Guests *</label>
                <input
                  type="number"
                  name="guests"
                  min="1"
                  required
                  value={formData.guests}
                  onChange={handleChange}
                  className="w-full min-h-[48px] px-4 py-3 rounded-none border border-white/20 focus:outline-none focus:border-cafe-caramel focus:ring-1 focus:ring-cafe-caramel transition-colors bg-white/10 focus:bg-white/20 text-white placeholder:text-white/50"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-cafe-beige uppercase tracking-widest mb-2">Special Request (Optional)</label>
                <textarea
                  name="specialRequest"
                  rows="4"
                  value={formData.specialRequest}
                  onChange={handleChange}
                  className="w-full min-h-[48px] px-4 py-3 rounded-none border border-white/20 focus:outline-none focus:border-cafe-caramel focus:ring-1 focus:ring-cafe-caramel transition-colors bg-white/10 focus:bg-white/20 text-white placeholder:text-white/50 resize-none"
                  placeholder="Any allergies, seating preferences, or occasion?"
                ></textarea>
              </div>
            </div>

            <div className="pt-6">
              <Button type="submit" variant="primary" className="w-full py-4 text-lg uppercase tracking-widest text-sm font-semibold" disabled={loading}>
                {loading ? 'Processing...' : 'Proceed to Payment'}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Reservation;
