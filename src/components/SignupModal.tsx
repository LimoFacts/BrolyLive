import React, { useState } from 'react';
import { X, Mail, Lock, User as UserIcon, Phone, ShieldCheck, ArrowRight, CheckCircle2, AlertCircle, KeyRound } from 'lucide-react';
import { User } from '../types';

interface SignupModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccessLogin: (user: User) => void;
  onSwitchToLogin: () => void;
  refUserId?: string | null;
}

export const SignupModal: React.FC<SignupModalProps> = ({
  isOpen,
  onClose,
  onSuccessLogin,
  onSwitchToLogin,
  refUserId
}) => {
  const [step, setStep] = useState<'form' | 'otp'>('form');

  // Form State
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [countryCode, setCountryCode] = useState('+966');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [password, setPassword] = useState('');

  // OTP State
  const [userId, setUserId] = useState('');
  const [serverOtpCode, setServerOtpCode] = useState('');
  const [inputOtp, setInputOtp] = useState('');

  // UI status
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const fullPhone = `${countryCode} ${phoneNumber.trim()}`;

  const handleSignupSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!username.trim() || !email.trim() || !phoneNumber.trim() || !password.trim()) {
      setError('Please fill in all details (Username, Gmail, Phone number, and Password).');
      return;
    }

    if (!email.includes('@')) {
      setError('Please enter a valid Gmail / Email address.');
      return;
    }

    setIsLoading(true);

    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username,
          email,
          phone: fullPhone,
          password,
          refUserId
        })
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to initiate signup.');
      }

      setUserId(data.userId);
      setServerOtpCode(data.otpCode);
      setStep('otp');
      setSuccessMsg(`A 6-digit verification code was sent to ${email}.`);
    } catch (err: any) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (inputOtp.trim().length !== 6) {
      setError('Please enter the full 6-digit code.');
      return;
    }

    setIsLoading(true);

    try {
      const res = await fetch('/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId,
          email,
          otpCode: inputOtp.trim()
        })
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Verification failed.');
      }

      // Success! Auto log in
      onSuccessLogin(data.user);
      onClose();
    } catch (err: any) {
      setError(err.message || 'Invalid code.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md p-6 sm:p-8 shadow-2xl relative text-slate-100 my-8">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {step === 'form' ? (
          <div>
            <div className="text-center mb-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-950/80 border border-emerald-500/30 rounded-full text-emerald-400 text-xs font-semibold mb-3">
                <span>🇸🇦 Saudi Arabia</span>
                <span>•</span>
                <span>Pakistan 🇵🇰</span>
              </div>
              <h2 className="text-2xl font-bold text-white">Create Account</h2>
              <p className="text-xs text-slate-400 mt-1">
                Enter your details to register for video calling
              </p>
            </div>

            {error && (
              <div className="mb-4 p-3 bg-red-950/50 border border-red-500/50 rounded-xl flex items-center gap-2 text-red-300 text-xs">
                <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSignupSubmit} className="space-y-4">
              {/* Username */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Full Name / Username
                </label>
                <div className="relative">
                  <UserIcon className="w-4 h-4 text-slate-500 absolute left-3 top-3.5" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. Muhammad Ali"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl pl-9 pr-3 py-2.5 text-sm text-white outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Gmail / Email */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Gmail / Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-3.5" />
                  <input
                    type="email"
                    required
                    placeholder="name@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl pl-9 pr-3 py-2.5 text-sm text-white outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Phone with Country Code */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Phone Number with Country Code
                </label>
                <div className="flex gap-2">
                  <select
                    value={countryCode}
                    onChange={(e) => setCountryCode(e.target.value)}
                    className="bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl px-2 py-2.5 text-xs text-emerald-400 font-semibold outline-none cursor-pointer"
                  >
                    <option value="+966">🇸🇦 +966 (KSA)</option>
                    <option value="+92">🇵🇰 +92 (PK)</option>
                    <option value="+971">🇦🇪 +971 (UAE)</option>
                    <option value="+1">🇺🇸 +1 (US)</option>
                    <option value="+44">🇬🇧 +44 (UK)</option>
                  </select>
                  <div className="relative flex-1">
                    <Phone className="w-4 h-4 text-slate-500 absolute left-3 top-3.5" />
                    <input
                      type="tel"
                      required
                      placeholder="300 1234567"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl pl-9 pr-3 py-2.5 text-sm text-white outline-none transition-colors"
                    />
                  </div>
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-3.5" />
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl pl-9 pr-3 py-2.5 text-sm text-white outline-none transition-colors"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full mt-2 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {isLoading ? 'Creating Account...' : 'Continue to 6-Digit Code'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <div className="mt-6 text-center text-xs text-slate-400 border-t border-slate-800 pt-4">
              <span>Already have an account? </span>
              <button
                type="button"
                onClick={onSwitchToLogin}
                className="text-emerald-400 font-semibold hover:underline cursor-pointer"
              >
                Login here
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="text-center mb-6">
              <div className="p-3 rounded-full bg-emerald-950/80 border border-emerald-500/40 w-fit mx-auto text-emerald-400 mb-3">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h2 className="text-2xl font-bold text-white">Enter 6-Digit Code</h2>
              <p className="text-xs text-slate-400 mt-1">
                We sent a 6-digit code to verify <span className="text-emerald-300 font-medium">{email}</span>
              </p>
            </div>

            {/* Notification banner showing the generated OTP */}
            {serverOtpCode && (
              <div className="mb-6 p-3 bg-emerald-950/60 border border-emerald-500/50 rounded-xl text-center">
                <div className="text-xs text-emerald-300 font-medium mb-1">
                  📨 Live Web Verification Code:
                </div>
                <div className="text-2xl font-mono font-bold tracking-widest text-emerald-400">
                  {serverOtpCode}
                </div>
                <div className="text-[10px] text-slate-400 mt-1">
                  Auto-generated for live web testing
                </div>
              </div>
            )}

            {error && (
              <div className="mb-4 p-3 bg-red-950/50 border border-red-500/50 rounded-xl flex items-center gap-2 text-red-300 text-xs">
                <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1 text-center">
                  6-Digit Verification Code
                </label>
                <div className="relative">
                  <KeyRound className="w-5 h-5 text-slate-500 absolute left-3 top-3.5" />
                  <input
                    type="text"
                    maxLength={6}
                    required
                    placeholder="123456"
                    value={inputOtp}
                    onChange={(e) => setInputOtp(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl pl-10 pr-3 py-3 text-center text-xl font-mono tracking-widest text-white outline-none transition-colors"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {isLoading ? 'Verifying...' : 'Verify Code & Complete Signup'}
                <CheckCircle2 className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setStep('form')}
                className="w-full py-2 text-xs text-slate-400 hover:text-white transition-colors"
              >
                ← Back to details
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
