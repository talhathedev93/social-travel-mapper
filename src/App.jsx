import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Sayfalar (Pages)
import Dashboard from './pages/Dashboard';
import LandingPage from './pages/LandingPage';
import ListsPage from './pages/ListsPage';
import RoutesPage from './pages/RoutesPage';

// Bileşenler (Components)
import ProtectedRoute from './components/ProtectedRoute';


const App = () => {
  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      <Routes>
        {/* Landing Page (Giriş Yapılmamış Kullanıcılar İçin) */}
        <Route path="/" element={<LandingPage />} />
        
        {/* Giriş Yapılmış Kullanıcılar İçin Korunan Rotalar */}
        <Route 
          path="/dashboard" 
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path="/lists" 
          element={
            <ProtectedRoute>
              <ListsPage />
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path="/routes" 
          element={
            <ProtectedRoute>
              <RoutesPage />
            </ProtectedRoute>
          } 
        />
      </Routes>
    </div>
  );
};

export default App;