import React, { useState, useEffect } from 'react';
import { Share2, Copy, Check, MessageSquare, Facebook, Twitter, UserPlus, Video, Users, Search, Sparkles, HeartHandshake, PhoneCall } from 'lucide-react';
import { User, Friend } from '../types';

interface FriendsSectionProps {
  user: User;
  onStartCallWithFriend: (friend: Friend) => void;
}

export const FriendsSection: React.FC<FriendsSectionProps> = ({ user, onStartCallWithFriend }) => {
  const [friends, setFriends] = useState<Friend[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [addSuccessMsg, setAddSuccessMsg] = useState<string | null>(null);
  const [addErrorMsg, setAddErrorMsg] = useState<string | null>(null);
  const [isAdding, setIsAdding] = useState(false);

  // Generate shareable referral link
  const currentOrigin = typeof window !== 'undefined' ? window.location.origin : '';
  const shareableLink = `${currentOrigin}/?ref=${user.id}`;

  const fetchFriends = async () => {
    setIsLoading(true);
    try {
      const res = await fetch(`/api/friends/${user.id}`);
      if (res.ok) {
        const data = await res.json();
        setFriends(data.friends || []);
      }
    } catch (e) {
      console.error('Error fetching friends:', e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchFriends();
  }, [user.id]);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareableLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  // WhatsApp Share URL
  const whatsappMsg = encodeURIComponent(
    `Salam! Join me on PakSaudi Connect for free video calling between Saudi Arabia 🇸🇦 and Pakistan 🇵🇰. Click here to connect: ${shareableLink}`
  );
  const whatsappUrl = `https://api.whatsapp.com/send?text=${whatsappMsg}`;

  // Facebook Share URL
  const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareableLink)}`;

  // Twitter (X) Share URL
  const twitterMsg = encodeURIComponent(
    `Join me on PakSaudi Connect for video calling between Saudi Arabia 🇸🇦 & Pakistan 🇵🇰! ${shareableLink}`
  );
  const twitterUrl = `https://twitter.com/intent/tweet?text=${twitterMsg}`;

  const handleAddFriendManual = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setAddErrorMsg(null);
    setAddSuccessMsg(null);
    setIsAdding(true);

    try {
      const res = await fetch('/api/friends/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          currentUserId: user.id,
          friendIdentifier: searchQuery.trim()
        })
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Could not add friend.');
      }

      setAddSuccessMsg(data.message || 'Friend added successfully!');
      setSearchQuery('');
      fetchFriends();
    } catch (err: any) {
      setAddErrorMsg(err.message || 'Failed to add friend.');
    } finally {
      setIsAdding(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* 1. Sharable Link & Social Media Share Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-emerald-950/70 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2.5 rounded-xl bg-emerald-950/80 border border-emerald-500/40 text-emerald-400">
            <Share2 className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Your Personal Invite & Friend Link</h2>
            <p className="text-xs text-slate-400">
              Share this link on WhatsApp, Facebook, or Twitter. Anyone who registers using your link automatically becomes your friend!
            </p>
          </div>
        </div>

        {/* Shareable Link Box */}
        <div className="mt-4 p-2 sm:p-3 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-between gap-3">
          <span className="text-xs sm:text-sm font-mono text-emerald-300 truncate pl-2 select-all">
            {shareableLink}
          </span>
          <button
            onClick={handleCopyLink}
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs sm:text-sm rounded-lg shadow transition-all flex items-center gap-2 shrink-0 cursor-pointer"
          >
            {copied ? <Check className="w-4 h-4 text-white" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Copied!' : 'Copy Link'}</span>
          </button>
        </div>

        {/* Social Sharing Options */}
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
          {/* WhatsApp */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="py-3 px-4 bg-emerald-900/40 hover:bg-emerald-800/60 border border-emerald-600/40 text-emerald-200 font-semibold text-xs sm:text-sm rounded-xl transition-all flex items-center justify-center gap-2 group"
          >
            <MessageSquare className="w-4 h-4 text-emerald-400 group-hover:scale-110 transition-transform" />
            <span>Share on WhatsApp</span>
          </a>

          {/* Facebook */}
          <a
            href={facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="py-3 px-4 bg-blue-950/40 hover:bg-blue-900/60 border border-blue-600/40 text-blue-200 font-semibold text-xs sm:text-sm rounded-xl transition-all flex items-center justify-center gap-2 group"
          >
            <Facebook className="w-4 h-4 text-blue-400 group-hover:scale-110 transition-transform" />
            <span>Share on Facebook</span>
          </a>

          {/* Twitter / X */}
          <a
            href={twitterUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="py-3 px-4 bg-slate-950 hover:bg-slate-800 border border-slate-700 text-slate-200 font-semibold text-xs sm:text-sm rounded-xl transition-all flex items-center justify-center gap-2 group"
          >
            <Twitter className="w-4 h-4 text-slate-300 group-hover:scale-110 transition-transform" />
            <span>Share on Twitter (X)</span>
          </a>
        </div>

        <div className="mt-4 p-3 bg-slate-950/60 border border-slate-800/80 rounded-xl flex items-center gap-2 text-xs text-slate-400">
          <HeartHandshake className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>
            <strong>Instant Friendship Linking:</strong> When Person B opens your WhatsApp link, registers or logs in, both your account and Person B's account will immediately show each other as friends ready for video calling!
          </span>
        </div>
      </div>

      {/* 2. Manual Add Friend Form */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <UserPlus className="w-4 h-4 text-emerald-400" />
          <span>Add Friend Manually (By Gmail or Phone Number)</span>
        </h3>

        {addSuccessMsg && (
          <div className="p-3 bg-emerald-950/60 border border-emerald-500/50 rounded-xl text-emerald-300 text-xs flex items-center gap-2">
            <Check className="w-4 h-4 text-emerald-400" />
            <span>{addSuccessMsg}</span>
          </div>
        )}

        {addErrorMsg && (
          <div className="p-3 bg-red-950/50 border border-red-500/50 rounded-xl text-red-300 text-xs">
            {addErrorMsg}
          </div>
        )}

        <form onSubmit={handleAddFriendManual} className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-3.5" />
            <input
              type="text"
              placeholder="Enter friend's Gmail address or Phone number..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl pl-9 pr-3 py-2.5 text-sm text-white outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={isAdding || !searchQuery.trim()}
            className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs sm:text-sm rounded-xl transition-all disabled:opacity-50 cursor-pointer shrink-0"
          >
            {isAdding ? 'Adding...' : 'Add Friend'}
          </button>
        </form>
      </div>

      {/* 3. Connected Friends List */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-4">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Users className="w-5 h-5 text-emerald-400" />
            <span>Connected Friends ({friends.length})</span>
          </h3>
          <span className="text-xs text-slate-400">Ready for video calling</span>
        </div>

        {isLoading ? (
          <div className="py-8 text-center text-slate-400 text-sm">
            Loading friends list...
          </div>
        ) : friends.length === 0 ? (
          <div className="py-10 text-center text-slate-400 space-y-3">
            <Users className="w-10 h-10 text-slate-600 mx-auto" />
            <p className="text-sm">No friends added yet.</p>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Share your invite link above on WhatsApp or Facebook! As soon as someone signs up using your link, they will appear right here.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {friends.map((friend) => (
              <div
                key={friend.id}
                className="p-4 bg-slate-950/80 border border-slate-800/80 hover:border-emerald-500/50 rounded-xl flex items-center justify-between gap-3 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-emerald-600 to-teal-800 flex items-center justify-center text-white font-bold text-base shrink-0">
                    {friend.username.charAt(0).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="font-semibold text-white text-sm truncate">{friend.username}</span>
                      {friend.country === 'Saudi Arabia' && <span className="text-sm">🇸🇦</span>}
                      {friend.country === 'Pakistan' && <span className="text-sm">🇵🇰</span>}
                    </div>
                    <div className="text-xs text-slate-400 truncate">{friend.email}</div>
                    <div className="text-[11px] text-slate-500 font-mono">{friend.phone}</div>
                  </div>
                </div>

                <button
                  onClick={() => onStartCallWithFriend(friend)}
                  className="px-3 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs rounded-lg shadow flex items-center gap-1.5 transition-all cursor-pointer shrink-0"
                >
                  <Video className="w-3.5 h-3.5" />
                  <span>Start Video Call</span>
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
