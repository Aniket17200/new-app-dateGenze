import React, { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Eagerly load Home to prevent flicker on initial load
import Home from './pages/Home';

// Lazy load other pages for performance
const About = React.lazy(() => import('./pages/About'));
const Contact = React.lazy(() => import('./pages/Contact'));
const OtpVerification = React.lazy(() => import('./pages/OtpVerification'));
const LoginPage = React.lazy(() => import('./pages/LoginPage'));
const Signup = React.lazy(() => import('./pages/Signup'));
const SignupStep1 = React.lazy(() => import('./pages/SignupStep1'));
const EmailVerification = React.lazy(() => import('./pages/EmailVerification'));
const ForgotPasswordPage = React.lazy(() => import('./pages/ForgotPasswordPage'));
const ResetPasswordPage = React.lazy(() => import('./pages/ResetPasswordPage'));
const ProfileSetup = React.lazy(() => import('./pages/ProfileSetup'));
const ProfileFeed = React.lazy(() => import('./pages/ProfileFeed'));
const MyProfilePage = React.lazy(() => import('./pages/MyProfilePage'));
const SettingsPage = React.lazy(() => import('./pages/SettingsPage'));
const PrivacySettingsPage = React.lazy(() => import('./pages/PrivacySettingsPage'));
const NotificationSettingsPage = React.lazy(() => import('./pages/NotificationSettingsPage'));
const MessagingApp = React.lazy(() => import('./pages/MessagingApp'));
const MatchesPage = React.lazy(() => import('./pages/MatchesPage'));
const BlindDatePage = React.lazy(() => import('./pages/BlindDatePage'));
const PhotoManagerPage = React.lazy(() => import('./pages/PhotoManagerPage'));

// Loading component
const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-background-light dark:bg-background-dark">
    <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
  </div>
);

function App() {
  return (
    <Router>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/otp" element={<OtpVerification />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/signup/step1" element={<SignupStep1 />} />
          <Route path="/email-verification" element={<EmailVerification />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
          <Route path="/profile-setup" element={<ProfileSetup />} />
          <Route path="/profile-feed" element={<ProfileFeed />} />
          <Route path="/my-profile" element={<MyProfilePage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/settings/privacy" element={<PrivacySettingsPage />} />
          <Route path="/settings/notifications" element={<NotificationSettingsPage />} />
          <Route path="/messages" element={<MessagingApp />} />
          <Route path="/matches" element={<MatchesPage />} />
          <Route path="/blind-date" element={<BlindDatePage />} />
          <Route path="/photos" element={<PhotoManagerPage />} />

          {/* Catch all - Redirect to Home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;
