
import { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { ThemeContext } from '../context/ThemeContext';
import Card from '../components/common/Card';
import Input from '../components/common/Input';
import Button from '../components/common/Button';

export const Settings = () => {
  const { state } = useContext(AppContext);
  const { isDark } = useContext(ThemeContext);
  const { user } = state;

  const [settings, setSettings] = useState({
    currency: 'USD',
    timezone: 'America/New_York',
    dateFormat: 'MM/DD/YYYY',
    theme: 'light',
    notifications: {
      email: true,
      push: true,
      summary: true,
    },
    privacy: {
      dataCollection: true,
      analytics: true,
      marketing: false,
    },
  });

  const [savedMessage, setSavedMessage] = useState('');

  const handleSettingChange = (section, key, value) => {
    setSettings((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [key]: value,
      },
    }));
  };

  const handleBasicSettingChange = (key, value) => {
    setSettings((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleSaveSettings = () => {
    setSavedMessage('Settings saved successfully!');
    setTimeout(() => setSavedMessage(''), 3000);
    // In a real app, you would save to backend here
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDark ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'}`}>
      <div className="p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold mb-2">Settings</h1>
            <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Manage your application settings and preferences</p>
          </div>
        </div>

        {/* Success Message */}
        {savedMessage && (
          <div className={`mb-6 p-4 rounded-lg ${isDark ? 'bg-green-900 text-green-200' : 'bg-green-100 text-green-800'}`}>
            ✓ {savedMessage}
          </div>
        )}

        {/* General Settings */}
        <Card className={`mb-6 ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white'}`}>
          <h2 className={`text-xl sm:text-2xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-800'}`}>General Settings</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-4">
            <div>
              <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Currency</label>
              <select
                value={settings.currency}
                onChange={(e) => handleBasicSettingChange('currency', e.target.value)}
                className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${isDark ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
            >
              <option value="USD">US Dollar ($)</option>
              <option value="EUR">Euro (€)</option>
              <option value="GBP">British Pound (£)</option>
              <option value="CAD">Canadian Dollar (C$)</option>
              <option value="AUD">Australian Dollar (A$)</option>
              <option value="INR">Indian Rupee (₹)</option>
            </select>
          </div>

          <div>
            <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Timezone</label>
            <select
              value={settings.timezone}
              onChange={(e) => handleBasicSettingChange('timezone', e.target.value)}
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${isDark ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
            >
              <option value="America/New_York">Eastern Time (ET)</option>
              <option value="America/Chicago">Central Time (CT)</option>
              <option value="America/Denver">Mountain Time (MT)</option>
              <option value="America/Los_Angeles">Pacific Time (PT)</option>
              <option value="Europe/London">London (GMT)</option>
              <option value="Europe/Paris">Paris (CET)</option>
              <option value="Asia/Tokyo">Tokyo (JST)</option>
              <option value="Australia/Sydney">Sydney (AEDT)</option>
            </select>
          </div>

          <div>
            <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Date Format</label>
            <select
              value={settings.dateFormat}
              onChange={(e) => handleBasicSettingChange('dateFormat', e.target.value)}
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${isDark ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
            >
              <option value="MM/DD/YYYY">MM/DD/YYYY</option>
              <option value="DD/MM/YYYY">DD/MM/YYYY</option>
              <option value="YYYY-MM-DD">YYYY-MM-DD</option>
              <option value="DD-MMM-YY">DD-MMM-YY</option>
            </select>
          </div>

          <div>
            <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Theme</label>
            <select
              value={settings.theme}
              onChange={(e) => handleBasicSettingChange('theme', e.target.value)}
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${isDark ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
            >
              <option value="light">Light Mode</option>
              <option value="dark">Dark Mode</option>
              <option value="auto">Auto (System)</option>
            </select>
          </div>
        </div>

        <button
          onClick={handleSaveSettings}
          className={`mt-6 px-6 py-2 rounded-lg transition ${isDark ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-blue-500 hover:bg-blue-600 text-white'}`}
        >
          Save General Settings
        </button>
      </Card>

      {/* Notification Settings */}
      <Card className={`mb-6 ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white'}`}>
        <h2 className="text-xl sm:text-2xl font-bold mb-6">Notifications</h2>

        <div className="space-y-3 sm:space-y-4">
          <div className={`flex flex-col sm:flex-row sm:items-center sm:justify-between p-4 border rounded-lg gap-4 ${isDark ? 'border-gray-700 bg-gray-700' : 'border-gray-300 bg-gray-50'}`}>
            <div className="min-w-0">
              <p className="font-semibold">Email Notifications</p>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Receive alerts and updates via email</p>
            </div>
            <input
              type="checkbox"
              checked={settings.notifications.email}
              onChange={(e) => handleSettingChange('notifications', 'email', e.target.checked)}
              className="w-5 h-5 cursor-pointer shrink-0"
            />
          </div>

          <div className={`flex flex-col sm:flex-row sm:items-center sm:justify-between p-4 border rounded-lg gap-4 ${isDark ? 'border-gray-700 bg-gray-700' : 'border-gray-300 bg-gray-50'}`}>
            <div className="min-w-0">
              <p className="font-semibold">Push Notifications</p>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Get browser notifications for important events</p>
            </div>
            <input
              type="checkbox"
              checked={settings.notifications.push}
              onChange={(e) => handleSettingChange('notifications', 'push', e.target.checked)}
              className="w-5 h-5 cursor-pointer shrink-0"
            />
          </div>

          <div className={`flex flex-col sm:flex-row sm:items-center sm:justify-between p-4 border rounded-lg gap-4 ${isDark ? 'border-gray-700 bg-gray-700' : 'border-gray-300 bg-gray-50'}`}>
            <div className="min-w-0">
              <p className="font-semibold">Weekly Summary</p>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Receive a weekly summary of your transactions</p>
            </div>
            <input
              type="checkbox"
              checked={settings.notifications.summary}
              onChange={(e) => handleSettingChange('notifications', 'summary', e.target.checked)}
              className="w-5 h-5 cursor-pointer shrink-0"
            />
          </div>
        </div>

        <button
          onClick={handleSaveSettings}
          className={`mt-6 px-6 py-2 rounded-lg transition ${isDark ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-blue-500 hover:bg-blue-600 text-white'}`}
        >
          Save Notification Settings
        </button>
      </Card>

      {/* Privacy & Data Settings */}
      <Card className={`mb-6 ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white'}`}>
        <h2 className="text-xl sm:text-2xl font-bold mb-6">Privacy & Data</h2>

        <div className="space-y-3 sm:space-y-4">
          <div className={`flex flex-col sm:flex-row sm:items-center sm:justify-between p-4 border rounded-lg gap-4 ${isDark ? 'border-gray-700 bg-gray-700' : 'border-gray-300 bg-gray-50'}`}>
            <div className="min-w-0">
              <p className="font-semibold">Data Collection</p>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Allow collection of usage data to improve features</p>
            </div>
            <input
              type="checkbox"
              checked={settings.privacy.dataCollection}
              onChange={(e) => handleSettingChange('privacy', 'dataCollection', e.target.checked)}
              className="w-5 h-5 cursor-pointer shrink-0"
            />
          </div>

          <div className={`flex flex-col sm:flex-row sm:items-center sm:justify-between p-4 border rounded-lg gap-4 ${isDark ? 'border-gray-700 bg-gray-700' : 'border-gray-300 bg-gray-50'}`}>
            <div className="min-w-0">
              <p className="font-semibold">Analytics</p>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Help us understand how you use the app</p>
            </div>
            <input
              type="checkbox"
              checked={settings.privacy.analytics}
              onChange={(e) => handleSettingChange('privacy', 'analytics', e.target.checked)}
              className="w-5 h-5 cursor-pointer shrink-0"
            />
          </div>

          <div className={`flex flex-col sm:flex-row sm:items-center sm:justify-between p-4 border rounded-lg gap-4 ${isDark ? 'border-gray-700 bg-gray-700' : 'border-gray-300 bg-gray-50'}`}>
            <div className="min-w-0">
              <p className="font-semibold">Marketing Communications</p>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Receive promotional offers and news</p>
            </div>
            <input
              type="checkbox"
              checked={settings.privacy.marketing}
              onChange={(e) => handleSettingChange('privacy', 'marketing', e.target.checked)}
              className="w-5 h-5 cursor-pointer shrink-0"
            />
          </div>
        </div>

        <button
          onClick={handleSaveSettings}
          className={`mt-6 px-6 py-2 rounded-lg transition ${isDark ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-blue-500 hover:bg-blue-600 text-white'}`}
        >
          Save Privacy Settings
        </button>
      </Card>

      {/* Account Settings */}
      <Card className={`mb-6 ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white'}`}>
        <h2 className="text-xl sm:text-2xl font-bold mb-6">Account</h2>

        <div className="space-y-4">
          <div className={`py-4 border-b ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>
            <p className={`text-sm mb-1 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Email Address</p>
            <p className="font-semibold break-all">{user.email}</p>
          </div>

          <div className={`py-4 border-b ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>
            <p className={`text-sm mb-1 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Account Status</p>
            <p className="font-semibold text-green-600">Active • Premium Member</p>
          </div>

          <div className="py-4">
            <p className={`text-sm mb-1 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Member Since</p>
            <p className="font-semibold">January 2024</p>
          </div>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row gap-2 sm:gap-4">
          <Button variant="secondary">Change Password</Button>
          <Button variant="secondary">Update Email</Button>
        </div>
      </Card>

      {/* Data Management */}
      <Card className={`mb-6 border-l-4 border-orange-500 ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white'}`}>
        <h2 className="text-xl sm:text-2xl font-bold mb-6">Data Management</h2>

        <div className="space-y-4 sm:space-y-6">
          <div>
            <p className="font-semibold mb-2">Export Your Data</p>
            <p className={`text-sm mb-4 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Download all your financial data in CSV or JSON format</p>
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
              <Button variant="secondary">Export as CSV</Button>
              <Button variant="secondary">Export as JSON</Button>
            </div>
          </div>

          <div className={`pt-4 sm:pt-6 border-t ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>
            <p className="font-semibold mb-2">Import Data</p>
            <p className={`text-sm mb-4 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Import transactions from a CSV file</p>
            <Button variant="secondary">Choose File</Button>
          </div>
        </div>
      </Card>

      {/* Danger Zone */}
      <Card className={`border-2 ${isDark ? 'bg-gray-800 border-red-900' : 'bg-white border-red-200'}`}>
        <h2 className={`text-xl sm:text-2xl font-bold mb-4 ${isDark ? 'text-red-400' : 'text-red-600'}`}>Danger Zone</h2>
        <p className={`mb-4 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
          These actions cannot be undone. Please proceed with caution.
        </p>

        <div className="space-y-2 sm:space-y-3">
          <Button variant="danger">Clear All Data</Button>
          <Button variant="danger">Delete Account</Button>
        </div>
      </Card>
      </div>
    </div>
  );
};

export default Settings;
