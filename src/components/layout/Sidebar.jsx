/**
 * Sidebar Component
 * Navigation sidebar for the application with dark mode support
 */
import { useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ThemeContext } from '../../context/ThemeContext';

export const Sidebar = () => {
  const location = useLocation();
  const { isDark } = useContext(ThemeContext);

  const navItems = [
    { label: 'Dashboard', path: '/', icon: '📊' },
    { label: 'Transactions', path: '/transactions', icon: '💳' },
    { label: 'Insights', path: '/insights', icon: '📈' },
    { label: 'Profile', path: '/profile', icon: '👤' },
  ];

  const bottomItems = [
    { label: 'Settings', path: '/settings', icon: '⚙️' },
    { label: 'Logout', path: '/logout', icon: '🚪' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <aside className={`w-64 min-h-screen p-6 flex flex-col transition-colors duration-300 ${isDark ? 'bg-gray-900 text-white' : 'bg-white text-gray-800 border-r border-gray-200'}`}>
      <h1 className={`text-2xl font-bold mb-8 ${isDark ? 'text-white' : 'text-gray-800'}`}>💰 FinDash</h1>
      
      <nav className="space-y-4 flex-1">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center gap-3 px-4 py-2 rounded transition-colors ${
              isActive(item.path)
                ? isDark
                  ? 'bg-blue-600 text-white'
                  : 'bg-blue-100 text-blue-700'
                : isDark
                ? 'hover:bg-gray-800'
                : 'hover:bg-gray-100'
            }`}
          >
            <span className="text-lg">{item.icon}</span>
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>

      <div className={`border-t pt-4 space-y-2 ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>
        {bottomItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center gap-3 px-4 py-2 rounded transition-colors ${
              isActive(item.path)
                ? isDark
                  ? 'bg-blue-600 text-white'
                  : 'bg-blue-100 text-blue-700'
                : isDark
                ? 'hover:bg-gray-800'
                : 'hover:bg-gray-100'
            }`}
          >
            <span className="text-lg">{item.icon}</span>
            <span>{item.label}</span>
          </Link>
        ))}
      </div>
    </aside>
  );
};

export default Sidebar;
