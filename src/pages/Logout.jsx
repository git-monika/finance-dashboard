
import { useEffect, useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { ThemeContext } from '../context/ThemeContext';
import Card from '../components/common/Card';
import Button from '../components/common/Button';

export const Logout = () => {
  const navigate = useNavigate();
  const { isDark } = useContext(ThemeContext);
  const [logoutProgress, setLogoutProgress] = useState(false);
  const [countdown, setCountdown] = useState(3);

  const handleLogout = () => {
    setLogoutProgress(true);
    
    // Simulate logout process
    setTimeout(() => {
      // Clear session/local storage
      localStorage.clear();
      sessionStorage.clear();
      
      // Show countdown then redirect
      const timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            navigate('/');
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }, 1500);
  };

  const handleCancel = () => {
    navigate(-1);
  };

  return (
    <div className={`min-h-screen flex items-center justify-center p-4 transition-colors duration-300 ${isDark ? 'bg-gray-900 text-white' : 'bg-linear-to-br from-blue-50 to-indigo-100'}`}>
      <div className="w-full max-w-md">
        {!logoutProgress ? (
          <Card className={`${isDark ? 'bg-gray-800' : 'shadow-lg'}`}>
            <div className="text-center mb-6">
              <div className="text-4xl sm:text-6xl mb-4">👋</div>
              <h1 className="text-2xl sm:text-3xl font-bold mb-2">Ready to Go?</h1>
              <p className={`mt-2 text-sm sm:text-base ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>You will be logged out of your account</p>
            </div>

            <div className={`border rounded-lg p-4 mb-6 ${isDark ? 'bg-yellow-900 border-yellow-700 text-yellow-200' : 'bg-yellow-50 border-yellow-200 text-yellow-800'}`}>
              <p className="text-sm">
                <span className="font-semibold">Note:</span> You can log back in anytime with your credentials. Your data is safe and secure.
              </p>
            </div>

            <div className="space-y-2 sm:space-y-3">
              <Button
                variant="danger"
                onClick={handleLogout}
                className="w-full"
              >
                Yes, Logout
              </Button>
              <Button
                variant="secondary"
                onClick={handleCancel}
                className="w-full"
              >
                Cancel
              </Button>
            </div>

            <div className={`mt-6 p-4 rounded-lg ${isDark ? 'bg-blue-900 text-blue-200' : 'bg-blue-50 text-gray-600'}`}>
              <p className="text-xs text-center">
                Your session will be securely closed and all temporary data will be cleared.
              </p>
            </div>
          </Card>
        ) : (
          <Card className={`${isDark ? 'bg-gray-800' : 'shadow-lg'}`}>
            <div className="text-center mb-6">
              <div className={`inline-flex items-center justify-center w-14 sm:w-16 h-14 sm:h-16 rounded-full mb-4 ${isDark ? 'bg-green-900' : 'bg-green-100'}`}>
                <svg className={`sm:w-8 w-6 sm:h-8 h-6 ${isDark ? 'text-green-400' : 'text-green-600'}`} fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold mb-2">Logged Out!</h2>
              <p className={`mt-2 text-sm sm:text-base ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>You've been successfully logged out</p>
            </div>

            <div className={`border rounded-lg p-4 mb-6 text-sm ${isDark ? 'bg-blue-900 border-blue-700 text-blue-200' : 'bg-blue-50 border-blue-200 text-blue-800'}`}>
              <p>
                Redirecting you in <span className="font-bold text-base sm:text-lg">{countdown}</span> seconds...
              </p>
            </div>

            <div className="w-full bg-gray-300 dark:bg-gray-700 rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all duration-300 ${isDark ? 'bg-green-500' : 'bg-green-500'}`}
                style={{ width: `${((3 - countdown) / 3) * 100}%` }}
              ></div>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Logout;
