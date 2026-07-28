import React from 'react';
import { User as UserIcon, Mail, Phone, ShieldCheck, Calendar, Globe, Share2, Sparkles } from 'lucide-react';
import { User } from '../types';

interface ProfileSectionProps {
  user: User;
  onNavigateToFriends: () => void;
  onNavigateToVideoCall: () => void;
}

export const ProfileSection: React.FC<ProfileSectionProps> = ({
  user,
  onNavigateToFriends,
  onNavigateToVideoCall
}) => {
  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Top Banner Card */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-emerald-950/60 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 relative z-10">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-700 flex items-center justify-center text-white text-2xl font-bold shadow-lg shadow-emerald-900/40 border border-emerald-400/30">
              {user.username.charAt(0).toUpperCase()}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold text-white">{user.username}</h1>
                {user.country === 'Saudi Arabia' && <span className="text-xl">🇸🇦</span>}
                {user.country === 'Pakistan' && <span className="text-xl">🇵🇰</span>}
              </div>
              <div className="text-xs text-slate-400 mt-0.5 flex items-center gap-2">
                <span className="inline-flex items-center gap-1 text-emerald-400 font-medium">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Verified Account
                </span>
                <span>•</span>
                <span>ID: {user.id}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={onNavigateToVideoCall}
              className="flex-1 sm:flex-none px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Instant Call</span>
            </button>
            <button
              onClick={onNavigateToFriends}
              className="flex-1 sm:flex-none px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-semibold text-sm rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Share2 className="w-4 h-4 text-emerald-400" />
              <span>Invite Friends</span>
            </button>
          </div>
        </div>
      </div>

      {/* User Details Grid */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
        <h2 className="text-lg font-bold text-white border-b border-slate-800 pb-3 flex items-center gap-2">
          <UserIcon className="w-5 h-5 text-emerald-400" />
          <span>Account Profile Details</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 bg-slate-950/60 border border-slate-800/80 rounded-xl">
            <div className="text-xs text-slate-400 mb-1 flex items-center gap-1.5">
              <UserIcon className="w-3.5 h-3.5 text-emerald-400" />
              <span>Full Name / Username</span>
            </div>
            <div className="text-sm font-semibold text-white">{user.username}</div>
          </div>

          <div className="p-4 bg-slate-950/60 border border-slate-800/80 rounded-xl">
            <div className="text-xs text-slate-400 mb-1 flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-emerald-400" />
              <span>Gmail / Email Address</span>
            </div>
            <div className="text-sm font-semibold text-white font-mono">{user.email}</div>
          </div>

          <div className="p-4 bg-slate-950/60 border border-slate-800/80 rounded-xl">
            <div className="text-xs text-slate-400 mb-1 flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-emerald-400" />
              <span>Phone Number (with Country Code)</span>
            </div>
            <div className="text-sm font-semibold text-white font-mono">{user.phone}</div>
          </div>

          <div className="p-4 bg-slate-950/60 border border-slate-800/80 rounded-xl">
            <div className="text-xs text-slate-400 mb-1 flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-emerald-400" />
              <span>Detected Region / Country</span>
            </div>
            <div className="text-sm font-semibold text-emerald-300 flex items-center gap-2">
              <span>{user.country || 'Saudi Arabia / Pakistan'}</span>
              {user.country === 'Saudi Arabia' && <span>🇸🇦</span>}
              {user.country === 'Pakistan' && <span>🇵🇰</span>}
            </div>
          </div>
        </div>

        <div className="p-4 bg-slate-950/80 border border-slate-800 rounded-xl flex items-center justify-between text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-slate-500" />
            <span>Account Verification Status: <strong className="text-emerald-400">6-Digit Code Verified ✓</strong></span>
          </div>
          <span className="text-slate-500">PakSaudi Network</span>
        </div>
      </div>
    </div>
  );
};
