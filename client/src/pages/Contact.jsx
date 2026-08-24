import React, { useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import Button from '../components/Button';
import { useToast } from '../context/ToastContext';
import api from '../services/api';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const Contact = () => {
  const { addToast } = useToast();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const { data } = await api.post('/contact', formData);
      if (data.success) {
        addToast('Message sent successfully. We will get back to you soon!', 'success');
        setFormData({ name: '', email: '', phone: '', message: '' });
      }
    } catch (error) {
      addToast(error.response?.data?.message || 'Failed to send message.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-24 min-h-screen bg-cafe-cream px-4 sm:px-6 lg:px-8 pb-20">
      <div className="max-w-7xl mx-auto">
        <SectionHeading title="Let's Talk." subtitle="Contact Us" className="mt-10" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mt-16">
          {/* Contact Info */}
          <div>
            <h3 className="font-serif text-3xl font-bold text-cafe-charcoal mb-8">We'd love to hear from you</h3>
            <p className="text-gray-600 mb-10 leading-relaxed text-lg">
              Whether you have a question about our menu, want to book a large event, or just want to say hello, we're here.
            </p>

            <div className="space-y-8">
              <div className="flex items-start">
                <div className="bg-cafe-beige/50 p-3 rounded-full mr-5 text-cafe-caramel">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-cafe-charcoal mb-1">Address</h4>
                  <p className="text-gray-600">[CAFÉ ADDRESS]</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-cafe-beige/50 p-3 rounded-full mr-5 text-cafe-caramel">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-cafe-charcoal mb-1">Phone</h4>
                  <p className="text-gray-600">[PHONE NUMBER]</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-cafe-beige/50 p-3 rounded-full mr-5 text-cafe-caramel">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-cafe-charcoal mb-1">Email</h4>
                  <p className="text-gray-600">[EMAIL ADDRESS]</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-cafe-beige/50 p-3 rounded-full mr-5 text-cafe-caramel">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-cafe-charcoal mb-1">Opening Hours</h4>
                  <p className="text-gray-600">[OPENING HOURS]</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 md:p-10 rounded-2xl shadow-lg">
            <h3 className="font-serif text-2xl font-bold text-cafe-charcoal mb-6">Send us a message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Name *</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-cafe-caramel focus:ring-1 focus:ring-cafe-caramel"
                  placeholder="Your Name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-cafe-caramel focus:ring-1 focus:ring-cafe-caramel"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone *</label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-cafe-caramel focus:ring-1 focus:ring-cafe-caramel"
                  placeholder="Your Phone Number"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Message *</label>
                <textarea
                  name="message"
                  required
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-cafe-caramel focus:ring-1 focus:ring-cafe-caramel resize-none"
                  placeholder="How can we help you?"
                ></textarea>
              </div>

              <Button type="submit" variant="primary" className="w-full py-4" disabled={loading}>
                {loading ? 'Sending...' : 'Send Message'}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
