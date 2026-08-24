import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import SectionHeading from '../components/SectionHeading';
import Button from '../components/Button';
import { useToast } from '../context/ToastContext';
import api from '../services/api';

const Reservation = () => {
  const { addToast } = useToast();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  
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
        setSuccess(true);
        addToast('Reservation request submitted successfully!', 'success');
      }
    } catch (error) {
      addToast(error.response?.data?.message || 'Something went wrong. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="pt-24 min-h-screen bg-cafe-cream px-4 sm:px-6 lg:px-8 pb-20 flex items-center justify-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-2xl w-full bg-white p-10 md:p-16 rounded-2xl shadow-xl text-center"
        >
          <div className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-8">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-cafe-charcoal mb-4">You're on the List.</h2>
          <p className="text-lg text-gray-600 mb-10 leading-relaxed">
            Your reservation request has been received. We'll get back to you shortly to confirm your table.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button to="/" variant="secondary">Back to Home</Button>
            <a href={`https://wa.me/${import.meta.env.VITE_WHATSAPP_NUMBER || ''}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium transition-all duration-300 shadow-sm bg-[#25D366] text-white hover:bg-[#1ebd5a]">
              WhatsApp Us
            </a>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-24 min-h-screen bg-cafe-cream px-4 sm:px-6 lg:px-8 pb-20">
      <div className="max-w-7xl mx-auto">
        <SectionHeading title="Save Yourself a Seat." subtitle="Reservations" className="mt-10 !mb-4" />
        <p className="text-center text-lg text-gray-600 mb-12 max-w-2xl mx-auto">
          Good conversations deserve a good table. Fill out the form below to request a reservation.
        </p>

        <div className="max-w-3xl mx-auto bg-white p-8 md:p-12 rounded-2xl shadow-lg">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-cafe-caramel focus:ring-1 focus:ring-cafe-caramel"
                  placeholder="John Doe"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-cafe-caramel focus:ring-1 focus:ring-cafe-caramel"
                  placeholder="+91 98765 43210"
                />
              </div>

              {/* Email */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-cafe-caramel focus:ring-1 focus:ring-cafe-caramel"
                  placeholder="john@example.com"
                />
              </div>

              {/* Date */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Date *</label>
                <input
                  type="date"
                  name="date"
                  required
                  value={formData.date}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-cafe-caramel focus:ring-1 focus:ring-cafe-caramel"
                />
              </div>

              {/* Time */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Time *</label>
                <input
                  type="time"
                  name="time"
                  required
                  value={formData.time}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-cafe-caramel focus:ring-1 focus:ring-cafe-caramel"
                />
              </div>

              {/* Guests */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Number of Guests *</label>
                <input
                  type="number"
                  name="guests"
                  min="1"
                  required
                  value={formData.guests}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-cafe-caramel focus:ring-1 focus:ring-cafe-caramel"
                />
              </div>

              {/* Special Request */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Special Request (Optional)</label>
                <textarea
                  name="specialRequest"
                  rows="4"
                  value={formData.specialRequest}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-cafe-caramel focus:ring-1 focus:ring-cafe-caramel resize-none"
                  placeholder="Any allergies, seating preferences, or occasion?"
                ></textarea>
              </div>
            </div>

            <div className="pt-4 text-center">
              <Button type="submit" variant="primary" className="w-full md:w-auto px-12 py-4 text-lg" disabled={loading}>
                {loading ? 'Submitting...' : 'Reserve Table'}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Reservation;
