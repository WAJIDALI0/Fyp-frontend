import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';

// General Pages
import Header from './Header';
import Herosection from './Herosection';
import ServicesSection from './ServicesSection';
import AboutSection from './AboutSection';
import Portfolio from './PortfolioSection';
import Testimonials from './Testimonials';
import Footer from './Footer';

// Authentication
import Login from './Login';
import ClientLogin from './ClientLogin';
import FreelancerLogin from './FreelancerLogin';
import ClientForm from './ClientForm';
import FreelancerForm from './FreelancerForm';
import ClientForgotPassword from './ClientForgotPassword';
import FreelancerForgotPassword from './FreelancerForgotPassword';

// Dashboards
import ClientDashboard from './Client-Dashboard/ClientDashboard';
import Dashboard from './Dashboard/Dashboard';
import ProfilePage from './Dashboard/ProfilePage';
import Settings from './Dashboard/Settings';

// Client Features
import VerifyPhone from './Client-Dashboard/VerifyPhone';
import BillingMethod from './Client-Dashboard/BillingMethod';

// Shared Features
import ProjectBrowser from './ProjectBrowser';
import MessagingApp from './Message/MessagingApp';

// Withdrawal Pages
import WithdrawPayoneer from './Dashboard/withdraw/WithdrawPayoneer';
import WithdrawJazzCash from './Dashboard/withdraw/WithdrawJazzCash';
import WithdrawEasyPaisa from './Dashboard/withdraw/WithdrawEasyPaisa';
import WithdrawDebitCard from './Dashboard/withdraw/WithdrawDebitCard';
import WithdrawHandler from './Dashboard/withdraw/WithdrawHandler';

// PrivateRoute Wrapper
const PrivateRoute = ({ children, role }) => {
  const token = localStorage.getItem('token');
  const userRole = localStorage.getItem('role');

  if (!token || (role && role !== userRole)) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

function App() {
  const [profileImage, setProfileImage] = useState(null);

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        {/* Landing Page */}
        <Route
          path="/"
          element={
            <>
              <Header />
              <Herosection />
              <ServicesSection />
              <AboutSection />
              <Portfolio />
              <Testimonials />
              <Footer />
            </>
          }
        />

        {/* Authentication Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/client-login" element={<ClientLogin />} />
        <Route path="/freelancer-login" element={<FreelancerLogin />} />
        <Route path="/client-signup" element={<ClientForm />} />
        <Route path="/freelancer-signup" element={<FreelancerForm />} />
        <Route path="/client-forgot-password" element={<ClientForgotPassword />} />
        <Route path="/freelancer-forgot-password" element={<FreelancerForgotPassword />} />

        {/* Dashboards */}
        <Route
          path="/client-dashboard"
          element={
            <PrivateRoute role="client">
              <ClientDashboard profileImage={profileImage} setProfileImage={setProfileImage} />
            </PrivateRoute>
          }
        />
        <Route
          path="/dashboard"
          element={
            <PrivateRoute role="freelancer">
              <Dashboard role="freelancer" />
            </PrivateRoute>
          }
        />

        {/* Profile & Settings */}
        <Route
          path="/profile"
          element={
            <PrivateRoute>
              <ProfilePage profileImage={profileImage} setProfileImage={setProfileImage} />
            </PrivateRoute>
          }
        />
        <Route path="/settings" element={<Settings />} />

        {/* Client-Only Features */}
        <Route path="/verify-phone" element={<VerifyPhone />} />
        <Route path="/billing-method" element={<BillingMethod />} />

        {/* Projects & Messaging */}
        <Route path="/projects" element={<ProjectBrowser />} />
        <Route path="/messages" element={<MessagingApp role="client" />} />
        <Route path="/freelancer-messages" element={<MessagingApp role="freelancer" />} />

        {/* Withdrawals */}
        <Route path="/withdraw/payoneer" element={<WithdrawPayoneer />} />
        <Route path="/withdraw/debitcard" element={<WithdrawDebitCard />} />
        <Route path="/withdraw/jazzcash" element={<WithdrawJazzCash />} />
        <Route path="/withdraw/easypaisa" element={<WithdrawEasyPaisa />} />
        <Route path="/withdraw/:method" element={<WithdrawHandler />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
