import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { currentUser, logout } = useAuth();

  return (
    <nav className="bg-white shadow-md py-4 px-6 flex justify-between items-center">
      <Link to="/dashboard" className="text-2xl font-bold text-indigo-600">
        Social Travel
      </Link>
      
      <div className="flex items-center space-x-4">
        <Link to="/lists" className="text-gray-700 hover:text-indigo-600 font-medium">
          Listelerim
        </Link>
        <Link to="/routes" className="text-gray-700 hover:text-indigo-600 font-medium">
          Rotalarım
        </Link>
      </div>

      <div className="flex items-center space-x-4">
        {currentUser && (
          <div className="flex items-center">
            <img 
              src={currentUser.photoURL || 'https://via.placeholder.com/40'} 
              alt="Profil" 
              className="w-8 h-8 rounded-full mr-2" 
            />
            <span className="text-sm font-semibold hidden md:block">{currentUser.email.split('@')[0]}</span>
          </div>
        )}
        <button 
          onClick={logout} 
          className="bg-red-500 text-white font-semibold py-2 px-4 rounded-lg hover:bg-red-600 transition"
        >
          Çıkış Yap
        </button>
      </div>
    </nav>
  );
};

export default Navbar;