import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { WardrobeProvider } from './context/WardrobeContext';
import { ToastProvider } from './context/ToastContext';
import App from './App';
import './styles/globals.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <WardrobeProvider>
          <ToastProvider>
            <App />
          </ToastProvider>
        </WardrobeProvider>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);

