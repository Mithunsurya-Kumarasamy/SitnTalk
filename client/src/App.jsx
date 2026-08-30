import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import SmoothScroll from './components/SmoothScroll';
import CustomCursor from './components/CustomCursor';
import Preloader from './components/Preloader';

import Home from './pages/Home';
import Menu from './pages/Menu';
import About from './pages/About';
import Gallery from './pages/Gallery';
import Reservation from './pages/Reservation';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import ProtectedRoute from './components/ProtectedRoute';
import AdminLogin from './pages/admin/AdminLogin';
import Dashboard from './pages/admin/Dashboard';
import MenuManagement from './pages/admin/MenuManagement';
import ReservationManagement from './pages/admin/ReservationManagement';
import MessageManagement from './pages/admin/MessageManagement';

const App = () => {
  return (
    <SmoothScroll>
      <Router>
        <AuthProvider>
          <ToastProvider>
            <div className="flex flex-col min-h-screen bg-cafe-cream">
              <Preloader />
              <CustomCursor />
              <Navbar />
            <main className="flex-grow">
              <Routes>
                {/* Main Single Page Experience */}
                <Route path="/" element={<Home />} />
                
                {/* Independent Flow Pages */}
                <Route path="/reservation" element={<Reservation />} />
                
                {/* Auth Routes */}
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />
                <Route path="/reset-password/:token" element={<ResetPassword />} />
                
                {/* Admin Routes */}
                <Route path="/admin/login" element={<AdminLogin />} />
                
                {/* Protected Admin Routes */}
                <Route element={<ProtectedRoute />}>
                  <Route path="/admin/dashboard" element={<Dashboard />} />
                  <Route path="/admin/menu" element={<MenuManagement />} />
                  <Route path="/admin/reservations" element={<ReservationManagement />} />
                  <Route path="/admin/messages" element={<MessageManagement />} />
                </Route>
                
                {/* 404 */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </ToastProvider>
      </AuthProvider>
      </Router>
    </SmoothScroll>
  );
};

export default App;
