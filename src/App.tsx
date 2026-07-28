import React, { useState, useEffect } from 'react';
import { User, Friend, ActiveTab } from './types';
import { PermissionScreen } from './components/PermissionScreen';
import { HomePage } from './components/HomePage';
import { SignupModal } from './components/SignupModal';
import { LoginModal } from './components/LoginModal';
import { ProfileSection } from './components/ProfileSection';
import { FriendsSection } from './components/FriendsSection';
import { VideoCallSection } from './components/VideoCallSection';
import { SettingsSection } from './components/SettingsSection';
import { HostingGuide } from './components/HostingGuide';
import { User as UserIcon, Users, Video, Settings, Globe, LogOut, ShieldCheck, HeartHandshake } from 'lucide-react';

export default function App() {
  const [permissionsGranted, setPermissionsGranted] = useState(false);
  const [isSignupOpen, setIsSignupOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<ActiveTab>('profile');
  const [activeFriendForCall, setActiveFriendForCall] = useState<Friend | null>(null);

  // Check URL query parameters for referral ref=USER_ID
  const [refUserId, setRefUserId] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const ref = params.get('ref');
      if (ref) {
        setRefUserId(ref);
      }
    }
  }, []);

  // Check cached user in session/localStorage if available
  useEffect(() => {
    try {
      const cached = localStorage.getItem('paksaudi_user');
      if (cached) {
        setUser(JSON.parse(cached));
      }
    } catch (e) {
      console.warn('Error reading stored user session');
    }
  }, []);

  const handleLoginSuccess = (loggedInUser: User) => {
    setUser(loggedInUser);
    try {
      localStorage.setItem('paksaudi_user', JSON.stringify(loggedInUser));
    } catch (e) {}
    setIsLoginOpen(false);
    setIsSignupOpen(false);
    setActiveTab('profile');
  };

  const handleLogout = () => {
    setUser(null);
    try {
      localStorage.removeItem('paksaudi_user');
    } catch (e) {}
    setActiveTab('profile');
  };

  const handleStartCallWithFriend = (friend: Friend) => {
    setActiveFriendForCall(friend);
    setActiveTab('videocall');
  };

  // Step 1: Permission Screen First
  if (!permissionsGranted) {
    return (
      <PermissionScreen
        onPermissionsGranted={() => setPermissionsGranted(true)}
      />
    );
  }

  // Step 2: Unauthenticated Home Page View
  if (!user) {
    return (
      <>
        <HomePage
          onOpenSignup={() => {
            setIsSignupOpen(true);
            setIsLoginOpen(false);
          }}
          onOpenLogin={() => {
            setIsLoginOpen(true);
            setIsSignupOpen(false);
          }}
          referralUser={refUserId}
        />

        <SignupModal
          isOpen={isSignupOpen}
          onClose={() => setIsSignupOpen(false)}
          onSuccessLogin={handleLoginSuccess}
          onSwitchToLogin={() => {
            setIsSignupOpen(false);
            setIsLoginOpen(true);
          }}
          refUserId={refUserId}
        />

        <LoginModal
          isOpen={isLoginOpen}
          onClose={() => setIsLoginOpen(false)}
          onSuccessLogin={handleLoginSuccess}
          onSwitchToSignup={() => {
            setIsLoginOpen(false);
            setIsSignupOpen(true);
          }}
        />
      </>
    );
  }

  // Step 3: Authenticated User Dashboard
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      {/* Dashboard Navigation Header */}
      <header className="border-b border-slate-800 bg-slate-900/90 backdrop-blur sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🇸🇦</span>
            <div className="font-extrabold text-lg tracking-wide text-white flex items-center gap-1.5">
              <span>PakSaudi</span>
              <span className="text-emerald-400">Connect</span>
            </div>
            <span className="text-2xl">🇵🇰</span>

            <div className="hidden md:flex items-center gap-1.5 pl-3 border-l border-slate-800 text-xs text-slate-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Logged in: <strong className="text-white">{user.username}</strong></span>
            </div>
          </div>

          {/* Navigation Bar Tabs */}
          <nav className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 overflow-x-auto max-w-full">
            <button
              onClick={() => setActiveTab('profile')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'profile'
                  ? 'bg-emerald-600 text-white shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <UserIcon className="w-3.5 h-3.5" />
              <span>Profile</span>
            </button>

            <button
              onClick={() => setActiveTab('friends')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'friends'
                  ? 'bg-emerald-600 text-white shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              <span>Friends</span>
            </button>

            <button
              onClick={() => setActiveTab('videocall')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'videocall'
                  ? 'bg-emerald-600 text-white shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Video className="w-3.5 h-3.5" />
              <span>Video Call</span>
            </button>

            <button
              onClick={() => setActiveTab('settings')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'settings'
                  ? 'bg-emerald-600 text-white shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Settings className="w-3.5 h-3.5" />
              <span>Settings</span>
            </button>

            <button
              onClick={() => setActiveTab('hosting')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'hosting'
                  ? 'bg-emerald-600 text-white shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>Embedding Guide</span>
            </button>

            <button
              onClick={handleLogout}
              className="px-2.5 py-1.5 rounded-lg text-xs font-semibold text-red-400 hover:text-red-300 hover:bg-red-950/40 transition-all flex items-center gap-1 cursor-pointer whitespace-nowrap ml-1"
              title="Logout"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </nav>
        </div>
      </header>

      {/* Main Dashboard Workspace */}
      <main className="flex-1 max-w-6xl w-full mx-auto p-4 sm:p-6 my-2">
        {activeTab === 'profile' && (
          <ProfileSection
            user={user}
            onNavigateToFriends={() => setActiveTab('friends')}
            onNavigateToVideoCall={() => setActiveTab('videocall')}
          />
        )}

        {activeTab === 'friends' && (
          <FriendsSection
            user={user}
            onStartCallWithFriend={handleStartCallWithFriend}
          />
        )}

        {activeTab === 'videocall' && (
          <VideoCallSection
            user={user}
            activeFriend={activeFriendForCall}
          />
        )}

        {activeTab === 'settings' && (
          <SettingsSection
            user={user}
            onUserUpdated={(updated) => setUser(updated)}
          />
        )}

        {activeTab === 'hosting' && (
          <HostingGuide />
        )}
      </main>

      {/* Dashboard Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-4 text-center text-xs text-slate-500">
        <p>PakSaudi Connect • Cross Border Video Calling (Saudi Arabia 🇸🇦 ↔ Pakistan 🇵🇰)</p>
      </footer>
    </div>
  );
}
