/**
 * Profile Page
 * User profile management and display page
 */
import { useState, useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import Card from '../components/common/Card';
import Input from '../components/common/Input';
import Button from '../components/common/Button';

export const Profile = () => {
  const { isDark } = useContext(ThemeContext);
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    fullName: 'Monika Choudhary',
    email: 'choudharymonika0212@gmail.com',
    phone: '+91 7004837974',
    location: 'Noida India',
    currency: 'USD',
    accountType: 'Premium',
    joinDate: 'April 2026',
    bio: 'Finance enthusiast and budget optimizer',
  });

  const [editData, setEditData] = useState(profileData);
  const [savedMessage, setSavedMessage] = useState('');

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    setProfileData(editData);
    setIsEditing(false);
    setSavedMessage('Profile updated successfully!');
    setTimeout(() => setSavedMessage(''), 3000);
  };

  const handleCancel = () => {
    setEditData(profileData);
    setIsEditing(false);
  };

  return (
    <div>
      <h1 className={`text-2xl sm:text-3xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-800'}`}>My Profile</h1>

      {/* Success Message */}
      {savedMessage && (
        <div className={`mb-6 p-4 rounded-lg ${isDark ? 'bg-green-900 text-green-300' : 'bg-green-100 text-green-800'}`}>
          ✓ {savedMessage}
        </div>
      )}

      {/* Profile Header Card */}
      <Card className={`mb-6 ${isDark ? 'bg-gray-800 border-gray-700' : ''}`}>
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6">
          {/* Profile Avatar */}
          <div className="relative shrink-0">
            <div className={`w-20 sm:w-24 h-20 sm:h-24 rounded-full flex items-center justify-center text-2xl sm:text-3xl font-bold shadow-lg ${isDark ? 'bg-blue-700 text-blue-100' : 'bg-blue-500 text-white'}`}>
              {profileData.fullName.charAt(0)}
            </div>
            <div className="absolute bottom-0 right-0 w-5 h-5 sm:w-6 sm:h-6 bg-green-500 rounded-full border-2 border-white"></div>
          </div>

          {/* Profile Info */}
          <div className="flex-1 min-w-0">
            <h2 className={`text-xl sm:text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-800'}`}>{profileData.fullName}</h2>
            <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'} mt-1 break-all`}>{profileData.email}</p>
            <div className="flex flex-wrap gap-2 mt-3">
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${isDark ? 'bg-blue-900 text-blue-300' : 'bg-blue-100 text-blue-800'}`}>
                {profileData.accountType}
              </span>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${isDark ? 'bg-green-900 text-green-300' : 'bg-green-100 text-green-800'}`}>
                Active
              </span>
            </div>
          </div>

          {/* Action Button */}
          {!isEditing && (
            <Button
              variant="primary"
              onClick={() => setIsEditing(true)}
              className="self-start"
            >
              Edit Profile
            </Button>
          )}
        </div>
      </Card>

      {/* Profile Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Card>
          <p className="text-gray-600 text-sm mb-1">Account Age</p>
          <p className="text-2xl font-bold text-blue-600">{profileData.joinDate}</p>
        </Card>
        <Card>
          <p className="text-gray-600 text-sm mb-1">Transactions</p>
          <p className="text-2xl font-bold text-green-600">127</p>
        </Card>
        <Card>
          <p className="text-gray-600 text-sm mb-1">Total Saved</p>
          <p className="text-2xl font-bold text-purple-600">${(5000).toLocaleString()}</p>
        </Card>
      </div>

      {/* Account Settings Card */}
      <Card className="mb-6">
        <h3 className="text-2xl font-bold mb-6 text-gray-800">Account Settings</h3>

        {isEditing ? (
          <div className="space-y-4">
            <Input
              label="Full Name"
              name="fullName"
              value={editData.fullName}
              onChange={handleEditChange}
            />
            <Input
              label="Email"
              name="email"
              type="email"
              value={editData.email}
              onChange={handleEditChange}
            />
            <Input
              label="Phone"
              name="phone"
              type="tel"
              value={editData.phone}
              onChange={handleEditChange}
            />
            <Input
              label="Location"
              name="location"
              value={editData.location}
              onChange={handleEditChange}
            />
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Bio</label>
              <textarea
                name="bio"
                value={editData.bio}
                onChange={handleEditChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                rows="4"
              />
            </div>
            <Input
              label="Currency Preference"
              name="currency"
              value={editData.currency}
              onChange={handleEditChange}
            />

            <div className="pt-4 flex gap-4">
              <Button variant="primary" onClick={handleSave}>
                Save Changes
              </Button>
              <Button variant="secondary" onClick={handleCancel}>
                Cancel
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="pb-4 border-b">
                <p className="text-gray-600 text-sm">Full Name</p>
                <p className="text-lg font-semibold text-gray-800">{profileData.fullName}</p>
              </div>
              <div className="pb-4 border-b">
                <p className="text-gray-600 text-sm">Email</p>
                <p className="text-lg font-semibold text-gray-800">{profileData.email}</p>
              </div>
              <div className="pb-4 border-b">
                <p className="text-gray-600 text-sm">Phone</p>
                <p className="text-lg font-semibold text-gray-800">{profileData.phone}</p>
              </div>
              <div className="pb-4 border-b">
                <p className="text-gray-600 text-sm">Location</p>
                <p className="text-lg font-semibold text-gray-800">{profileData.location}</p>
              </div>
              <div className="pb-4 border-b">
                <p className="text-gray-600 text-sm">Currency</p>
                <p className="text-lg font-semibold text-gray-800">{profileData.currency}</p>
              </div>
              <div className="pb-4 border-b">
                <p className="text-gray-600 text-sm">Account Type</p>
                <p className="text-lg font-semibold text-blue-600">{profileData.accountType}</p>
              </div>
            </div>
            <div className="pt-4 border-t">
              <p className="text-gray-600 text-sm mb-2">Bio</p>
              <p className="text-gray-700">{profileData.bio}</p>
            </div>
          </div>
        )}
      </Card>

      {/* Security Settings */}
      <Card className="mb-6">
        <h3 className="text-2xl font-bold mb-4 text-gray-800">Security Settings</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between py-4 border-b">
            <div>
              <p className="font-semibold text-gray-800">Password</p>
              <p className="text-gray-600 text-sm">Last changed 2 months ago</p>
            </div>
            <Button variant="secondary">Change Password</Button>
          </div>
          <div className="flex items-center justify-between py-4 border-b">
            <div>
              <p className="font-semibold text-gray-800">Two-Factor Authentication</p>
              <p className="text-gray-600 text-sm">Enhance your account security</p>
            </div>
            <Button variant="secondary">Enable 2FA</Button>
          </div>
          <div className="flex items-center justify-between py-4">
            <div>
              <p className="font-semibold text-gray-800">Active Sessions</p>
              <p className="text-gray-600 text-sm">1 active session</p>
            </div>
            <Button variant="secondary">Manage Sessions</Button>
          </div>
        </div>
      </Card>

      {/* Danger Zone */}
      <Card className="border-2 border-red-200">
        <h3 className="text-2xl font-bold mb-4 text-red-600">Danger Zone</h3>
        <p className="text-gray-600 mb-4">
          Permanently delete your account and all associated data. This action cannot be undone.
        </p>
        <Button variant="danger">Delete Account</Button>
      </Card>
    </div>
  );
};

export default Profile;
