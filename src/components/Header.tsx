import React from 'react';
import { ShopSettings, TenantDoc } from '../types';
import { FilePlus, FileText, Settings, Store, LogOut, UserPlus } from 'lucide-react';
import { User } from 'firebase/auth';

interface HeaderProps {
  shopSettings: ShopSettings;
  activeTab: 'create' | 'list' | 'settings' | 'signup';
  onSelectTab: (tab: 'create' | 'list' | 'settings' | 'signup') => void;
  currentUser?: User | null;
  tenant?: TenantDoc | null;
  onSignOut?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  shopSettings,
  activeTab,
  onSelectTab,
  currentUser,
  tenant,
  onSignOut,
}) => {
  return (
    <header className="bg-yellow-400 text-slate-950 sticky top-0 z-50 border-b border-yellow-500/50 shadow-md">
      <div className="max-w-5xl mx-auto px-4 py-3 flex flex-col sm:flex-row items-center justify-between gap-3">
        {/* Shop Branding with Logo */}
        <div
          onClick={() => onSelectTab('create')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          {shopSettings.shopLogo ? (
            <img
              src={shopSettings.shopLogo}
              alt={shopSettings.shopName}
              className="w-10 h-10 rounded-full object-cover border-2 border-slate-900 group-hover:scale-105 transition-transform"
            />
          ) : (
            <div className="w-10 h-10 rounded-full bg-slate-900 text-yellow-400 flex items-center justify-center border-2 border-slate-900">
              <Store className="w-5 h-5" />
            </div>
          )}
          <div>
            <h1 className="font-extrabold text-lg text-slate-950 leading-tight flex items-center gap-2">
              {tenant?.name || shopSettings.shopName || 'Ledger Invoice Maker'}
            </h1>
            <p className="text-xs text-slate-800 font-bold">
              {tenant ? `Trial Plan • ${currentUser?.email}` : 'Easy Invoice Maker'}
            </p>
          </div>
        </div>

        {/* Navigation Buttons */}
        <nav className="flex items-center gap-2 w-full sm:w-auto justify-center flex-wrap">
          <button
            onClick={() => onSelectTab('create')}
            className={`flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-extrabold transition-all ${
              activeTab === 'create'
                ? 'bg-slate-950 text-yellow-400 shadow-md'
                : 'bg-yellow-300/80 text-slate-900 hover:bg-yellow-300 border border-yellow-500/40'
            }`}
          >
            <FilePlus className="w-4 h-4" />
            <span>Create Invoice</span>
          </button>

          <button
            onClick={() => onSelectTab('list')}
            className={`flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-extrabold transition-all ${
              activeTab === 'list'
                ? 'bg-slate-950 text-yellow-400 shadow-md'
                : 'bg-yellow-300/80 text-slate-900 hover:bg-yellow-300 border border-yellow-500/40'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>My Invoices</span>
          </button>

          <button
            onClick={() => onSelectTab('settings')}
            className={`flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-extrabold transition-all ${
              activeTab === 'settings'
                ? 'bg-slate-950 text-yellow-400 shadow-md'
                : 'bg-yellow-300/80 text-slate-900 hover:bg-yellow-300 border border-yellow-500/40'
            }`}
          >
            <Settings className="w-4 h-4" />
            <span>Shop Settings</span>
          </button>

          {currentUser ? (
            <button
              onClick={onSignOut}
              className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-extrabold bg-slate-900 text-slate-100 hover:bg-slate-800 transition-all border border-slate-900"
              title="Sign out of Firebase Auth"
            >
              <LogOut className="w-3.5 h-3.5 text-amber-300" />
              <span>Sign Out</span>
            </button>
          ) : (
            <button
              onClick={() => onSelectTab('signup')}
              className={`flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-extrabold transition-all ${
                activeTab === 'signup'
                  ? 'bg-emerald-800 text-white shadow-md'
                  : 'bg-[#2E6B4E] text-white hover:bg-[#23543d]'
              }`}
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>Sign Up</span>
            </button>
          )}
        </nav>
      </div>
    </header>
  );
};
