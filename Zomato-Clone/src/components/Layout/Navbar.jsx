import React from 'react';
import { useSelector } from 'react-redux';
import { getImageUrl } from '../../utils/api';

const Navbar = ({ toggleSidebar }) => {
  const { user } = useSelector((state) => state.auth);

  return (
    <header className="h-20 bg-white border-b border-gray-200 flex items-center justify-between px-8 sticky top-0 z-10">
      <div className="flex items-center gap-4">
        {/* Mobile menu btn */}
        <button onClick={toggleSidebar} className="md:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors flex items-center justify-center">
          <span className="material-symbols-outlined">menu</span>
        </button>
      </div>
      {/* Static navbar */}
      <div className="flex items-center gap-4">
        <div className="text-right hidden sm:block">
          <p className="text-sm font-bold text-gray-900">{user?.name}</p>
          <p className="text-xs text-gray-500 capitalize">{user?.role}</p>
        </div>
        <div className="h-10 w-10 rounded-full bg-red-100 flex items-center justify-center text-[var(--primary)] font-bold text-lg overflow-hidden border border-red-200">
          {user?.image ? (
            <img 
              src={getImageUrl(user.image)} 
              alt="Profile" 
              className="w-full h-full object-cover" 
              onError={(e) => { e.target.src = 'https://via.placeholder.com/40?text=U' }}
            />
          ) : (
            user?.name?.charAt(0) || 'R'
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
