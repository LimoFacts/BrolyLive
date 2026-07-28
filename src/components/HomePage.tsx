import React from 'react';
import { UserPlus, LogIn, Video, ShieldCheck, Share2, Globe, HeartHandshake, CheckCircle2 } from 'lucide-react';

interface HomePageProps {
  onOpenSignup: () => void;
  onOpenLogin: () => void;
  referralUser?: string | null;
}

export const HomePage: React.FC<HomePageProps> = ({ onOpenSignup, onOpenLogin, referralUser }) => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      {/* Top Banner Bar */}
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🇸🇦</span>
            <div className="font-bold text-lg text-white tracking-wide flex items-center gap-1.5">
              <span>PakSaudi</span>
              <span className="text-emerald-400">Connect</span>
            </div>
            <span className="text-2xl">🇵🇰</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onOpenLogin}
              className="px-4 py-2 text-sm font-semibold text-emerald-400 hover:text-emerald-300 border border-emerald-500/30 hover:border-emerald-500/80 rounded-lg transition-all cursor-pointer"
            >
              Login
            </button>
            <button
              onClick={onOpenSignup}
              className="px-4 py-2 text-sm font-semibold bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg transition-all shadow-md shadow-emerald-900/30 cursor-pointer"
            >
              Create Account
            </button>
          </div>
        </div>
      </header>

      {/* Main Hero Container */}
      <main className="flex-1 max-w-5xl mx-auto px-4 py-8 sm:py-16 flex flex-col items-center justify-center text-center">
        {referralUser && (
          <div className="mb-6 p-3 px-5 bg-emerald-900/40 border border-emerald-500/50 rounded-full text-emerald-300 text-sm font-medium flex items-center gap-2 animate-bounce">
            <HeartHandshake className="w-4 h-4 text-emerald-400" />
            <span>You were invited by a friend! Create an account below to connect automatically.</span>
          </div>
        )}

        {/* Countries Display Badge */}
        <div className="inline-flex items-center gap-3 bg-slate-900/80 border border-slate-800 rounded-full px-5 py-2 mb-6 shadow-inner">
          <span className="text-xl">🇸🇦</span>
          <span className="text-xs uppercase tracking-wider font-semibold text-emerald-400">Saudi Arabia</span>
          <span className="text-slate-500 font-bold">•</span>
          <span className="text-xs uppercase tracking-wider font-semibold text-emerald-400">Pakistan</span>
          <span className="text-xl">🇵🇰</span>
        </div>

        {/* Main Banner Heading - Exact Request Text */}
        <h1 className="text-3xl sm:text-5xl font-black text-white leading-tight mb-6 max-w-4xl tracking-tight">
          Saudi Arabia to Pakistan and Pakistan to Saudia Arabia Video Calling
        </h1>

        <p className="text-slate-300 text-base sm:text-lg max-w-2xl mb-10 leading-relaxed font-normal">
          High-definition, low-latency crystal clear video calls linking families, friends, and businesses across Saudi Arabia & Pakistan. Free, secure, and instant.
        </p>

        {/* Two Options requested by User */}
        <div className="w-full max-w-md bg-slate-900/90 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl backdrop-blur mb-12">
          <h2 className="text-lg font-bold text-white mb-6 flex items-center justify-center gap-2">
            <Video className="w-5 h-5 text-emerald-400" />
            <span>Get Started in 1 Minute</span>
          </h2>

          <div className="space-y-4">
            <button
              onClick={onOpenSignup}
              className="w-full py-4 px-6 bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-500 hover:to-green-500 text-white font-bold rounded-xl shadow-lg transition-all flex items-center justify-center gap-3 text-base group cursor-pointer"
            >
              <UserPlus className="w-5 h-5 group-hover:scale-110 transition-transform" />
              <span>Click Here to Create Account</span>
            </button>

            <button
              onClick={onOpenLogin}
              className="w-full py-3.5 px-6 bg-slate-800 hover:bg-slate-700/80 text-emerald-300 border border-slate-700 hover:border-emerald-500/50 font-semibold rounded-xl transition-all flex items-center justify-center gap-3 text-base cursor-pointer"
            >
              <LogIn className="w-5 h-5" />
              <span>Login to Existing Account</span>
            </button>
          </div>
        </div>

        {/* Feature Grid Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full text-left">
          <div className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-slate-700 transition-colors">
            <div className="p-3 rounded-xl bg-emerald-950/60 text-emerald-400 w-fit mb-4">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-white text-base mb-2">6-Digit Code Security</h3>
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
              Verify your Gmail or phone number with a secure 6-digit verification code during signup.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-slate-700 transition-colors">
            <div className="p-3 rounded-xl bg-emerald-950/60 text-emerald-400 w-fit mb-4">
              <Share2 className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-white text-base mb-2">WhatsApp & Social Sharing</h3>
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
              Share your personal invite link directly on WhatsApp, Facebook, or Twitter to connect automatically.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-slate-700 transition-colors">
            <div className="p-3 rounded-xl bg-emerald-950/60 text-emerald-400 w-fit mb-4">
              <Globe className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-white text-base mb-2">Embedded Jitsi Video</h3>
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
              Unlimited high definition video calls using free Jitsi WebRTC video rooms with zero time limits.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-6 text-center text-xs text-slate-500">
        <p>PakSaudi Connect © 2026 • Dedicated Cross-Border Video Calling between Saudi Arabia 🇸🇦 & Pakistan 🇵🇰</p>
      </footer>
    </div>
  );
};
