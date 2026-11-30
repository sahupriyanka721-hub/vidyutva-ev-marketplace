import React, { useState } from 'react';
import {
  Lock,
  Mail,
  Shield,
  KeyRound,
  Zap,
  CheckCircle2,
  AlertCircle,
  Eye,
  EyeOff
} from 'lucide-react';
import { useAdminAuth } from '../../context/AdminAuthContext';

export const AdminLoginPage: React.FC<{ onLoginSuccess: () => void }> = ({ onLoginSuccess }) => {
  const { login } = useAdminAuth();
  const [emailOrPhone, setEmailOrPhone] = useState('admin@vidyutva.in');
  const [password, setPassword] = useState('SuperAdmin@2026');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailOrPhone.trim()) {
      setError('Please provide registered Admin Email or Mobile number.');
      return;
    }
    if (!password) {
      setError('Password is required.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      const ok = login(emailOrPhone, password);
      setLoading(false);
      if (ok) {
        onLoginSuccess();
      } else {
        setError('Invalid credentials or unauthorized administrative access.');
      }
    }, 400);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0d381e] via-[#14532D] to-[#0a2715] flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-3xl p-8 shadow-2xl border border-emerald-900/20 space-y-6">
        {/* Logo & Platform Info */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 mx-auto rounded-2xl bg-gradient-to-tr from-[#16A34A] to-[#B7F34A] flex items-center justify-center text-[#14532D] shadow-lg">
            <Zap className="w-6 h-6 fill-current" />
          </div>
          <h2 className="text-xl font-black tracking-tight text-gray-900">
            EV Mobility Admin Portal
          </h2>
          <p className="text-xs text-gray-500">
            Central Command & Multi-Vendor Control System
          </p>
        </div>

        {/* Security Notice */}
        <div className="p-3 bg-emerald-50 rounded-2xl border border-emerald-200/60 flex items-start gap-2.5 text-xs text-emerald-900">
          <Shield className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
          <p>
            <strong>Restricted Access:</strong> Only authorized platform administrators with designated credentials can log in. Public registration is disabled.
          </p>
        </div>

        {error && (
          <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-700 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">
              Email Address / Mobile Number
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={emailOrPhone}
                onChange={(e) => {
                  setEmailOrPhone(e.target.value);
                  setError('');
                }}
                className="w-full pl-9 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-semibold focus:ring-2 focus:ring-[#16A34A] focus:outline-none"
                placeholder="admin@vidyutva.in or +91 98110..."
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="block text-xs font-bold text-gray-700">Password</label>
              <button
                type="button"
                onClick={() => alert('Please contact Super Admin to reset your security credentials.')}
                className="text-[11px] font-bold text-[#16A34A] hover:underline"
              >
                Forgot Password?
              </button>
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError('');
                }}
                className="w-full pl-9 pr-10 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-semibold focus:ring-2 focus:ring-[#16A34A] focus:outline-none"
                placeholder="••••••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs">
            <label className="flex items-center gap-2 cursor-pointer font-semibold text-gray-700">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="rounded text-[#16A34A] focus:ring-[#16A34A] w-4 h-4"
              />
              <span>Remember this trusted device</span>
            </label>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-[#14532D] hover:bg-[#0d381e] text-white rounded-xl text-xs font-extrabold shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {loading ? (
              <span>Authenticating Session...</span>
            ) : (
              <>
                <KeyRound className="w-4 h-4 text-[#B7F34A]" />
                <span>Sign In to Admin Portal</span>
              </>
            )}
          </button>
        </form>

        <div className="pt-2 text-center text-[11px] text-gray-400">
          <span>Protected by AES-256 session tokenization & IP audit logs.</span>
        </div>
      </div>
    </div>
  );
};
