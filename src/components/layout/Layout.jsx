/**
 * Layout Component
 * Main layout wrapper combining sidebar and navbar with dark mode support
 */
import { useContext } from 'react';
import { ThemeContext } from '../../context/ThemeContext';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

export const Layout = ({ children }) => {
  const { isDark } = useContext(ThemeContext);

  return (
    <div className={`flex ${isDark ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />
        <main className={`flex-1 p-6 ${isDark ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-800'}`}>
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
