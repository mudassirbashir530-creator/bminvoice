import React from 'react';
import { ShopSettings } from '../types';
import { FilePlus, FileText, Settings, Store } from 'lucide-react';

interface HeaderProps {
  shopSettings: ShopSettings;
  activeTab: 'create' | 'list' | 'settings';
  onSelectTab: (tab: 'create' | 'list' | 'settings') => void;
}

export const Header: React.FC<HeaderProps> = ({
  shopSettings,
  activeTab,
  onSelectTab,
}) => {
  return (
    <header className="bg-slate-900 text-white sticky top-0 z-50 border-b border-slate-800 shadow-md">
      <div className="max-w-4xl mx-auto px-4 py-3 flex flex-col sm:flex-row items-center justify-between gap-3">
        {/* Shop Branding with Logo */}
        <div
          onClick={() => onSelectTab('create')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          {shopSettings.shopLogo ? (
            <img
              src={shopSettings.shopLogo}
              alt={shopSettings.shopName}
              className="w-10 h-10 rounded-full object-cover border-2 border-emerald-400 group-hover:scale-105 transition-transform"
            />
          ) : (
            <div className="w-10 h-10 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center border-2 border-emerald-400">
              <Store className="w-5 h-5" />
            </div>
          )}
          <div>
            <h1 className="font-bold text-lg text-white leading-tight flex items-center gap-2">
              {shopSettings.shopName || 'My Shop'}
            </h1>
            <p className="text-xs text-slate-400 font-medium">Easy Invoice Maker</p>
          </div>
        </div>

        {/* Navigation Buttons */}
        <nav className="flex items-center gap-2 w-full sm:w-auto justify-center">
          <button
            onClick={() => onSelectTab('create')}
            className={`flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'create'
                ? 'bg-emerald-500 text-slate-950 shadow-sm'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <FilePlus className="w-4 h-4" />
            <span>Create Invoice</span>
          </button>

          <button
            onClick={() => onSelectTab('list')}
            className={`flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'list'
                ? 'bg-emerald-500 text-slate-950 shadow-sm'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>My Invoices</span>
          </button>

          <button
            onClick={() => onSelectTab('settings')}
            className={`flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'settings'
                ? 'bg-emerald-500 text-slate-950 shadow-sm'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <Settings className="w-4 h-4" />
            <span>Shop Settings</span>
          </button>
        </nav>
      </div>
    </header>
  );
};
