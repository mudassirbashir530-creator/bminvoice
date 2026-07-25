import React, { useState } from 'react';
import {
  createUserWithEmailAndPassword,
  signInWithPopup,
  updateProfile
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db, googleProvider } from '../lib/firebase';
import { TenantDoc } from '../types';
import { Eye, EyeOff, Loader2, ArrowRight, ShieldCheck, Check } from 'lucide-react';

interface SignUpProps {
  onSignUpSuccess: (tenant: TenantDoc) => void;
  onAlreadyHaveAccount?: () => void;
}

export const SignUp: React.FC<SignUpProps> = ({ onSignUpSuccess }) => {
  const [businessName, setBusinessName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [businessNameError, setBusinessNameError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [generalError, setGeneralError] = useState('');

  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const mapAuthError = (code: string): string => {
    switch (code) {
      case 'auth/email-already-in-use':
        return 'This email is already in use. Please use a different email.';
      case 'auth/invalid-email':
        return 'Please enter a valid email address.';
      case 'auth/weak-password':
        return 'Password should be at least 8 characters.';
      case 'auth/popup-closed-by-user':
        return 'Sign-up popup was closed. Please try again.';
      case 'auth/network-request-failed':
        return 'Network connection lost. Please check your network and try again.';
      default:
        return 'Could not complete sign up. Please check your details and try again.';
    }
  };

  const validate = (): boolean => {
    let valid = true;
    setBusinessNameError('');
    setEmailError('');
    setPasswordError('');
    setGeneralError('');

    if (!businessName.trim()) {
      setBusinessNameError('Business name is required.');
      valid = false;
    }

    if (!email.trim()) {
      setEmailError('Email address is required.');
      valid = false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      setEmailError('Please enter a valid email address.');
      valid = false;
    }

    if (!password) {
      setPasswordError('Password is required.');
      valid = false;
    } else if (password.length < 8) {
      setPasswordError('Password must be at least 8 characters long.');
      valid = false;
    }

    return valid;
  };

  const createTenantDocument = async (uid: string, name: string): Promise<TenantDoc> => {
    const tenantRef = doc(db, 'tenants', uid);
    const snap = await getDoc(tenantRef);

    if (snap.exists()) {
      return snap.data() as TenantDoc;
    }

    const cleanUidPrefix = uid.substring(0, 8).toLowerCase();
    const inboxAddress = `biz-${cleanUidPrefix}@inbox.yourapp.com`;

    const newTenant: TenantDoc = {
      id: uid,
      name: name.trim() || 'My Business',
      ownerUserId: uid,
      plan: 'trial',
      inboxAddress,
      createdAt: new Date().toISOString(),
    };

    await setDoc(tenantRef, newTenant);
    return newTenant;
  };

  const handleEmailSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setGeneralError('');

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email.trim(), password);
      const user = userCredential.user;

      if (businessName.trim()) {
        await updateProfile(user, { displayName: businessName.trim() }).catch(() => {});
      }

      const tenant = await createTenantDocument(user.uid, businessName);
      onSignUpSuccess(tenant);
    } catch (err: any) {
      console.error('Sign up error:', err);
      const errorCode = err.code || '';
      if (errorCode === 'auth/email-already-in-use' || errorCode === 'auth/invalid-email') {
        setEmailError(mapAuthError(errorCode));
      } else if (errorCode === 'auth/weak-password') {
        setPasswordError(mapAuthError(errorCode));
      } else {
        setGeneralError(mapAuthError(errorCode));
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignUp = async () => {
    setGoogleLoading(true);
    setGeneralError('');
    setBusinessNameError('');
    setEmailError('');
    setPasswordError('');

    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      const defaultName = businessName.trim() || user.displayName || 'My Business';

      const tenant = await createTenantDocument(user.uid, defaultName);
      onSignUpSuccess(tenant);
    } catch (err: any) {
      console.error('Google Sign-Up Error:', err);
      const errorCode = err.code || '';
      if (errorCode !== 'auth/popup-closed-by-user') {
        setGeneralError(mapAuthError(errorCode));
      }
    } finally {
      setGoogleLoading(false);
    }
  };

  return (
    <div className="min-h-[85vh] flex flex-col justify-center items-center px-4 py-8 bg-[#E6DFCC] text-[#1C2620]">
      <div className="w-full max-w-md bg-[#FAF7F0] border-2 border-[#1C2620]/20 rounded-2xl shadow-xl p-6 sm:p-8 space-y-6">
        
        {/* Header Branding */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#2E6B4E]/10 text-[#2E6B4E] border border-[#2E6B4E]/30 mb-1">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold font-serif-ledger text-[#1C2620] tracking-tight">
            Create Your Ledger Account
          </h1>
          <p className="text-xs sm:text-sm text-[#1C2620]/70 font-sans">
            Start your free 14-day trial. No credit card required.
          </p>
        </div>

        {/* General Error Alert */}
        {generalError && (
          <div className="p-3 bg-[#A13F2C]/10 border-l-4 border-[#A13F2C] text-[#A13F2C] text-xs font-semibold rounded-r-lg">
            {generalError}
          </div>
        )}

        {/* Sign Up Form */}
        <form onSubmit={handleEmailSignUp} className="space-y-4 text-left" noValidate>
          
          {/* Business Name Field */}
          <div>
            <label
              htmlFor="businessName"
              className="block text-xs font-bold uppercase tracking-wider text-[#1C2620]/80 mb-1"
            >
              Business Name <span className="text-[#A13F2C]">*</span>
            </label>
            <input
              id="businessName"
              type="text"
              placeholder="e.g. Acme Design Studio"
              value={businessName}
              onChange={(e) => {
                setBusinessName(e.target.value);
                if (businessNameError) setBusinessNameError('');
              }}
              className="w-full px-3.5 py-2.5 bg-white border border-[#1C2620]/30 rounded-xl text-sm font-sans text-[#1C2620] placeholder-[#1C2620]/40 focus:outline-none focus:ring-2 focus:ring-[#2E6B4E] focus:border-transparent transition-all shadow-sm"
              disabled={loading || googleLoading}
            />
            {businessNameError && (
              <p className="text-[#A13F2C] text-xs font-semibold mt-1 flex items-center gap-1">
                <span>•</span> {businessNameError}
              </p>
            )}
          </div>

          {/* Email Address Field */}
          <div>
            <label
              htmlFor="email"
              className="block text-xs font-bold uppercase tracking-wider text-[#1C2620]/80 mb-1"
            >
              Email Address <span className="text-[#A13F2C]">*</span>
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="name@company.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (emailError) setEmailError('');
              }}
              className="w-full px-3.5 py-2.5 bg-white border border-[#1C2620]/30 rounded-xl text-sm font-sans text-[#1C2620] placeholder-[#1C2620]/40 focus:outline-none focus:ring-2 focus:ring-[#2E6B4E] focus:border-transparent transition-all shadow-sm"
              disabled={loading || googleLoading}
            />
            {emailError && (
              <p className="text-[#A13F2C] text-xs font-semibold mt-1 flex items-center gap-1">
                <span>•</span> {emailError}
              </p>
            )}
          </div>

          {/* Password Field */}
          <div>
            <label
              htmlFor="password"
              className="block text-xs font-bold uppercase tracking-wider text-[#1C2620]/80 mb-1"
            >
              Password <span className="text-[#A13F2C]">*</span>
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="At least 8 characters"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (passwordError) setPasswordError('');
                }}
                className="w-full px-3.5 py-2.5 pr-10 bg-white border border-[#1C2620]/30 rounded-xl text-sm font-mono-ledger text-[#1C2620] placeholder-[#1C2620]/40 focus:outline-none focus:ring-2 focus:ring-[#2E6B4E] focus:border-transparent transition-all shadow-sm"
                disabled={loading || googleLoading}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-[#1C2620]/50 hover:text-[#1C2620] focus:outline-none focus:ring-2 focus:ring-[#2E6B4E] rounded"
                title={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {passwordError ? (
              <p className="text-[#A13F2C] text-xs font-semibold mt-1 flex items-center gap-1">
                <span>•</span> {passwordError}
              </p>
            ) : (
              <p className="text-[11px] text-[#1C2620]/50 mt-1">
                Must be at least 8 characters
              </p>
            )}
          </div>

          {/* Submit Primary Button */}
          <button
            type="submit"
            disabled={loading || googleLoading}
            className="w-full bg-[#2E6B4E] hover:bg-[#23543d] active:scale-[0.99] text-white font-bold text-sm py-3 px-4 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-[#2E6B4E] focus:ring-offset-2"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-white/90" />
                <span>Creating account...</span>
              </>
            ) : (
              <>
                <span>Create account</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Divider */}
        <div className="relative my-4 flex items-center justify-center">
          <div className="border-t border-[#1C2620]/20 w-full" />
          <span className="bg-[#FAF7F0] px-3 text-xs font-semibold text-[#1C2620]/50 uppercase tracking-widest absolute">
            OR
          </span>
        </div>

        {/* Google Secondary Button */}
        <button
          type="button"
          onClick={handleGoogleSignUp}
          disabled={loading || googleLoading}
          className="w-full bg-white hover:bg-[#E6DFCC]/40 active:scale-[0.99] text-[#1C2620] font-bold text-sm py-3 px-4 rounded-xl border border-[#1C2620]/30 shadow-sm transition-all flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-[#2E6B4E] focus:ring-offset-2"
        >
          {googleLoading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin text-[#1C2620]/70" />
              <span>Connecting to Google...</span>
            </>
          ) : (
            <>
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                />
              </svg>
              <span>Sign up with Google</span>
            </>
          )}
        </button>

        {/* Feature Highlights Footer */}
        <div className="pt-4 border-t border-[#1C2620]/10 text-xs text-[#1C2620]/70 flex justify-around">
          <span className="flex items-center gap-1 font-medium">
            <Check className="w-3.5 h-3.5 text-[#2E6B4E]" /> Automated Extraction
          </span>
          <span className="flex items-center gap-1 font-medium">
            <Check className="w-3.5 h-3.5 text-[#2E6B4E]" /> Custom Email Inbox
          </span>
        </div>

      </div>
    </div>
  );
};
