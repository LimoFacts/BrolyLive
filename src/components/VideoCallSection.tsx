import React, { useState } from 'react';
import { Video, Mic, MicOff, Camera, CameraOff, PhoneOff, Share2, Copy, Check, Users, Sparkles, ExternalLink } from 'lucide-react';
import { User, Friend } from '../types';

interface VideoCallSectionProps {
  user: User;
  activeFriend?: Friend | null;
}

export const VideoCallSection: React.FC<VideoCallSectionProps> = ({ user, activeFriend }) => {
  // Default room name based on active friend or user ID
  const initialRoomName = activeFriend
    ? `PakSaudi_Call_${user.username.replace(/\s+/g, '_')}_and_${activeFriend.username.replace(/\s+/g, '_')}`
    : `PakSaudi_Room_${user.username.replace(/\s+/g, '_')}`;

  const [roomName, setRoomName] = useState(initialRoomName);
  const [activeCallRoom, setActiveCallRoom] = useState<string | null>(initialRoomName);
  const [copied, setCopied] = useState(false);

  // Generate clean Jitsi Meet embed URL
  const getJitsiEmbedUrl = (room: string) => {
    const cleanRoom = room.replace(/[^a-zA-Z0-9_]/g, '_');
    return `https://meet.jit.si/${cleanRoom}#config.prejoinPageEnabled=false&userInfo.displayName="${encodeURIComponent(user.username)}"`;
  };

  const handleStartNewCall = () => {
    const newRoom = `PakSaudi_Call_${Math.random().toString(36).substring(2, 8)}`;
    setRoomName(newRoom);
    setActiveCallRoom(newRoom);
  };

  const handleCopyRoomLink = () => {
    if (!activeCallRoom) return;
    const fullRoomUrl = `https://meet.jit.si/${activeCallRoom}`;
    navigator.clipboard.writeText(fullRoomUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Call Banner Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xl">🇸🇦</span>
            <h1 className="text-xl font-bold text-white">
              {activeFriend ? `Video Call with ${activeFriend.username}` : 'Saudi-Pakistan Video Call Room'}
            </h1>
            <span className="text-xl">🇵🇰</span>
          </div>
          <p className="text-xs text-slate-400">
            Powered by Jitsi WebRTC • Free unlimited video calls between Saudi Arabia & Pakistan
          </p>
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto">
          <button
            onClick={handleCopyRoomLink}
            className="flex-1 md:flex-none px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-slate-700 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Room Link Copied!' : 'Copy Direct Call Link'}</span>
          </button>

          <button
            onClick={handleStartNewCall}
            className="flex-1 md:flex-none px-3.5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs rounded-xl shadow flex items-center justify-center gap-1.5 transition-all cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>Generate New Room</span>
          </button>
        </div>
      </div>

      {/* Embedded Jitsi Video Frame Container */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl relative min-h-[500px] sm:min-h-[600px] flex flex-col">
        {activeCallRoom ? (
          <iframe
            src={getJitsiEmbedUrl(activeCallRoom)}
            allow="camera; microphone; display-capture; autoplay; clipboard-write; fullscreen"
            className="w-full flex-1 border-0 min-h-[500px] sm:min-h-[600px] bg-slate-950"
            title="PakSaudi Video Call Room"
          />
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-slate-950 text-slate-400">
            <Video className="w-12 h-12 text-slate-600 mb-3" />
            <p className="text-base font-semibold text-white">No active room selected</p>
            <button
              onClick={handleStartNewCall}
              className="mt-4 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold rounded-xl"
            >
              Start Video Room
            </button>
          </div>
        )}

        {/* Room Info Bar at Bottom */}
        <div className="bg-slate-950 border-t border-slate-800/80 px-4 py-3 flex items-center justify-between text-xs text-slate-400">
          <div className="flex items-center gap-2 truncate">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-mono text-emerald-300 font-medium">
              Room: {activeCallRoom}
            </span>
          </div>

          <a
            href={`https://meet.jit.si/${activeCallRoom}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-slate-400 hover:text-emerald-300 transition-colors"
          >
            <span>Open in Full Screen Tab</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
};
