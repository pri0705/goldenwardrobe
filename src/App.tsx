import React, { lazy, Suspense } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ToastContainer from './components/ToastContainer';
import ProtectedRoute from './components/ProtectedRoute';

// Lazy load pages for code splitting
const Home = lazy(() => import('./pages/Home'));
const SignIn = lazy(() => import('./pages/SignIn'));
const SignUp = lazy(() => import('./pages/SignUp'));
const ForgotPassword = lazy(() => import('./pages/ForgotPassword'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Wardrobe = lazy(() => import('./pages/Wardrobe'));
const TryOn = lazy(() => import('./pages/TryOn'));
const Discover = lazy(() => import('./pages/Discover'));
const Favorites = lazy(() => import('./pages/Favorites'));
const Profile = lazy(() => import('./pages/Profile'));
const About = lazy(() => import('./pages/About'));

function LoadingFallback() {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '60vh',
      color: 'var(--color-text-muted)',
      fontSize: '1rem',
      fontFamily: 'var(--font-primary)',
    }}>
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '1rem',
      }}>
        <div style={{
          width: '40px',
          height: '40px',
          border: '3px solid var(--color-border)',
          borderTopColor: 'var(--color-primary)',
          borderRadius: '50%',
          animation: 'spin 0.8s linear infinite',
        }} />
        <span>Loading...</span>
        <style>{`@keyframes spin { to { transform: rotate(360deg) } }`}</style>
      </div>
    </div>
  );
}

// Pages where we don't show navbar/footer (auth pages)
const authPages = ['/signin', '/signup', '/forgot-password'];

export default function App() {
  const location = useLocation();
  const isAuthPage = authPages.includes(location.pathname);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {!isAuthPage && <Navbar />}
      <main style={{ flex: 1 }}>
        <Suspense fallback={<LoadingFallback />}>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/signin" element={<SignIn />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/about" element={<About />} />

            {/* Protected Routes */}
            <Route path="/dashboard" element={
              <ProtectedRoute><Dashboard /></ProtectedRoute>
            } />
            <Route path="/wardrobe" element={
              <ProtectedRoute><Wardrobe /></ProtectedRoute>
            } />
            <Route path="/try-on" element={
              <ProtectedRoute><TryOn /></ProtectedRoute>
            } />
            <Route path="/discover" element={
              <ProtectedRoute><Discover /></ProtectedRoute>
            } />
            <Route path="/favorites" element={
              <ProtectedRoute><Favorites /></ProtectedRoute>
            } />
            <Route path="/profile" element={
              <ProtectedRoute><Profile /></ProtectedRoute>
            } />

            {/* 404 */}
            <Route path="*" element={
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '60vh',
                gap: '1rem',
                textAlign: 'center',
                padding: '2rem',
              }}>
                <h1 style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '3rem',
                  color: 'var(--color-primary)',
                }}>404</h1>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '1.125rem' }}>
                  Page not found
                </p>
                <a href="/" style={{
                  padding: '0.75rem 1.5rem',
                  background: 'var(--color-accent)',
                  color: 'var(--color-text)',
                  borderRadius: '14px',
                  fontWeight: 600,
                  textDecoration: 'none',
                  marginTop: '0.5rem',
                }}>
                  Go Home
                </a>
              </div>
            } />
          </Routes>
        </Suspense>
      </main>
      {!isAuthPage && <Footer />}
      <ToastContainer />
    </div>
  );
}

