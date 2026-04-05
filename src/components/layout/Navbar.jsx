/**
 * Navbar Component
 * Top navigation bar component with user menu and dark mode toggle
 */
import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { ThemeContext } from '../../context/ThemeContext';

export const Navbar = () => {
  const navigate = useNavigate();
  const { isDark, toggleTheme } = useContext(ThemeContext);
  const [showMenu, setShowMenu] = useState(false);

  const handleNavigate = (path) => {
    navigate(path);
    setShowMenu(false);
  };

  return (
    <nav className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} shadow-md p-4 flex justify-between items-center sticky top-0 z-40 border-b transition-colors duration-300`}>
      <div className={`text-xl font-semibold ${isDark ? 'text-white' : 'text-gray-800'}`}>
        Finance Dashboard
      </div>
      
      <div className="flex gap-4 items-center relative">
        {/* Quick Actions */}
        <div className="hidden md:flex gap-2">
          <button 
            onClick={() => handleNavigate('/settings')}
            className={`px-4 py-2 rounded transition ${isDark ? 'text-gray-300 hover:bg-gray-700' : 'text-gray-700 hover:bg-gray-100'}`}
          >
            ⚙️ Settings
          </button>
        </div>

        {/* Dark Mode Toggle */}
        <button
          onClick={toggleTheme}
          className={`px-3 py-2 rounded-lg transition ${isDark ? 'bg-gray-700 text-yellow-400' : 'bg-gray-100 text-gray-700'}`}
          title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
        >
          {isDark ? '☀️' : '🌙'}
        </button>

        {/* User Menu */}
        <div className="relative">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${isDark ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}
          >
            <div className="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold">
              M
            </div>
            <span className={`hidden sm:inline ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Monika</span>
            <span className={isDark ? 'text-gray-500' : 'text-gray-600'}>▼</span>
          </button>

          {/* Dropdown Menu */}
          {showMenu && (
            <div className={`absolute right-0 mt-2 w-48 rounded-lg shadow-lg border ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} z-50 animate-fadeIn`}>
              <button
                onClick={() => handleNavigate('/profile')}
                className={`w-full text-left px-4 py-2 transition flex items-center gap-2 ${isDark ? 'text-gray-300 hover:bg-gray-700' : 'text-gray-700 hover:bg-gray-100'}`}
              >
                👤 View Profile
              </button>
              <button
                onClick={() => handleNavigate('/settings')}
                className={`w-full text-left px-4 py-2 transition flex items-center gap-2 md:hidden ${isDark ? 'text-gray-300 hover:bg-gray-700' : 'text-gray-700 hover:bg-gray-100'}`}
              >
                ⚙️ Settings
              </button>
              <div className={`border-t ${isDark ? 'border-gray-700' : 'border-gray-200'} my-1`}></div>
              <button
                onClick={() => handleNavigate('/logout')}
                className={`w-full text-left px-4 py-2 transition flex items-center gap-2 rounded-b-lg ${isDark ? 'text-red-400 hover:bg-gray-700' : 'text-red-600 hover:bg-red-50'}`}
              >
                🚪 Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
