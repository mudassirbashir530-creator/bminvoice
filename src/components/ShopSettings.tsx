import React, { useState } from 'react';
import { ShopSettings as ShopSettingsType } from '../types';
import { PRESET_LOGOS } from '../data/mockData';
import { Store, Upload, Check, Image as ImageIcon, Phone, MapPin, Mail, Percent, Save, Sparkles } from 'lucide-react';

interface ShopSettingsProps {
  settings: ShopSettingsType;
  onSaveSettings: (newSettings: ShopSettingsType) => void;
}

export const ShopSettings: React.FC<ShopSettingsProps> = ({
  settings,
  onSaveSettings,
}) => {
  const [shopName, setShopName] = useState(settings.shopName || '');
  const [shopLogo, setShopLogo] = useState(settings.shopLogo || '');
  const [shopPhone, setShopPhone] = useState(settings.shopPhone || '');
  const [shopAddress, setShopAddress] = useState(settings.shopAddress || '');
  const [shopEmail, setShopEmail] = useState(settings.shopEmail || '');
  const [taxRate, setTaxRate] = useState<number>(settings.taxRate || 10);
  const [customUrlInput, setCustomUrlInput] = useState('');
  const [savedSuccess, setSavedSuccess] = useState(false);

  // Handle Logo Image File Upload
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          setShopLogo(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleApplyCustomUrl = () => {
    if (customUrlInput.trim()) {
      setShopLogo(customUrlInput.trim());
      setCustomUrlInput('');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const updated: ShopSettingsType = {
      shopName,
      shopLogo,
      shopPhone,
      shopAddress,
      shopEmail,
      taxRate,
      currencySymbol: '$',
    };

    onSaveSettings(updated);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="max-w-2xl mx-auto p-4 sm:p-6 space-y-6">
      {/* Title */}
      <div className="text-center">
        <span className="inline-block bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full mb-2">
          Shop Owner Settings
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Shop & Logo Setup
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Add your shop logo here — every invoice created will automatically display this logo!
        </p>
      </div>

      {savedSuccess && (
        <div className="bg-emerald-500 text-white p-4 rounded-2xl shadow-lg flex items-center gap-3 animate-bounce">
          <Check className="w-6 h-6 bg-white/20 p-1 rounded-full shrink-0" />
          <div>
            <p className="font-extrabold text-sm">Shop Settings & Logo Saved Successfully!</p>
            <p className="text-xs text-emerald-100">All new generated invoices will use your new logo.</p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* SHOP LOGO SECTION */}
        <div className="bg-white p-5 sm:p-6 rounded-3xl border-2 border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center gap-2 text-emerald-700 font-extrabold text-sm border-b border-slate-100 pb-2">
            <ImageIcon className="w-5 h-5" />
            <span>Shop Logo (Will appear on every invoice)</span>
          </div>

          {/* Current Logo Preview */}
          <div className="bg-slate-50 p-4 rounded-2xl border-2 border-dashed border-slate-300 flex flex-col sm:flex-row items-center gap-4">
            {shopLogo ? (
              <img
                src={shopLogo}
                alt="Shop Logo Preview"
                className="w-24 h-24 rounded-2xl object-cover border-2 border-emerald-500 shadow-md bg-white shrink-0"
              />
            ) : (
              <div className="w-24 h-24 rounded-2xl bg-slate-200 text-slate-400 flex flex-col items-center justify-center font-bold text-xs shrink-0">
                <Store className="w-8 h-8 mb-1" />
                <span>No Logo</span>
              </div>
            )}

            <div className="flex-1 text-center sm:text-left space-y-2 w-full">
              <p className="font-bold text-xs text-slate-800">
                {shopLogo ? 'Active Shop Logo' : 'No shop logo uploaded yet'}
              </p>
              <p className="text-[11px] text-slate-500">
                Upload your logo photo from your device or select a preset below.
              </p>

              {/* Upload Button */}
              <label className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs px-4 py-2 rounded-xl cursor-pointer shadow-sm transition-colors">
                <Upload className="w-4 h-4" />
                <span>Upload Logo Photo</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          {/* Option: Paste URL */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Or Paste Image Web URL
            </label>
            <div className="flex gap-2">
              <input
                type="url"
                placeholder="https://example.com/my-logo.png"
                value={customUrlInput}
                onChange={(e) => setCustomUrlInput(e.target.value)}
                className="flex-1 bg-slate-50 border border-slate-200 focus:border-emerald-500 rounded-xl px-3 py-2 text-xs font-medium text-slate-800 focus:outline-none"
              />
              <button
                type="button"
                onClick={handleApplyCustomUrl}
                className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-3 py-2 rounded-xl"
              >
                Apply URL
              </button>
            </div>
          </div>

          {/* Option: Pick Quick Sample Logos */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-2">
              Or Choose Sample Shop Logo Icon:
            </label>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {PRESET_LOGOS.map((preset, idx) => (
                <button
                  type="button"
                  key={idx}
                  onClick={() => setShopLogo(preset.url)}
                  className={`p-2 rounded-xl border-2 text-center flex flex-col items-center gap-1 transition-all ${
                    shopLogo === preset.url
                      ? 'border-emerald-500 bg-emerald-50 ring-2 ring-emerald-400'
                      : 'border-slate-200 hover:border-slate-300 bg-white'
                  }`}
                >
                  <img
                    src={preset.url}
                    alt={preset.name}
                    className="w-10 h-10 rounded-lg object-cover"
                  />
                  <span className="text-[9px] font-bold text-slate-700 line-clamp-1">
                    {preset.name}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* SHOP DETAILS SECTION */}
        <div className="bg-white p-5 sm:p-6 rounded-3xl border-2 border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center gap-2 text-emerald-700 font-extrabold text-sm border-b border-slate-100 pb-2">
            <Store className="w-5 h-5" />
            <span>Shop Information</span>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Shop / Business Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Sunshine Corner Store"
              value={shopName}
              onChange={(e) => setShopName(e.target.value)}
              className="w-full bg-slate-50 border-2 border-slate-200 focus:border-emerald-500 focus:bg-white rounded-xl p-3 text-sm font-bold text-slate-800 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1">
                <Phone className="w-3.5 h-3.5 text-slate-400" />
                <span>Shop Phone</span>
              </label>
              <input
                type="text"
                placeholder="e.g. +1 (555) 234-5678"
                value={shopPhone}
                onChange={(e) => setShopPhone(e.target.value)}
                className="w-full bg-slate-50 border-2 border-slate-200 focus:border-emerald-500 focus:bg-white rounded-xl p-3 text-xs font-medium text-slate-800 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1">
                <Mail className="w-3.5 h-3.5 text-slate-400" />
                <span>Shop Email</span>
              </label>
              <input
                type="email"
                placeholder="e.g. hello@myshop.com"
                value={shopEmail}
                onChange={(e) => setShopEmail(e.target.value)}
                className="w-full bg-slate-50 border-2 border-slate-200 focus:border-emerald-500 focus:bg-white rounded-xl p-3 text-xs font-medium text-slate-800 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-slate-400" />
              <span>Shop Address</span>
            </label>
            <input
              type="text"
              placeholder="e.g. 123 Main Street, Suite 4, Springfield"
              value={shopAddress}
              onChange={(e) => setShopAddress(e.target.value)}
              className="w-full bg-slate-50 border-2 border-slate-200 focus:border-emerald-500 focus:bg-white rounded-xl p-3 text-xs font-medium text-slate-800 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1">
              <Percent className="w-3.5 h-3.5 text-slate-400" />
              <span>Default Tax Rate (%)</span>
            </label>
            <input
              type="number"
              min="0"
              max="100"
              value={taxRate}
              onChange={(e) => setTaxRate(Number(e.target.value) || 0)}
              className="w-full sm:w-40 bg-slate-50 border-2 border-slate-200 focus:border-emerald-500 focus:bg-white rounded-xl p-3 text-sm font-bold text-slate-800 focus:outline-none"
            />
          </div>
        </div>

        {/* SAVE BUTTON */}
        <button
          type="submit"
          className="w-full bg-emerald-600 hover:bg-emerald-500 active:scale-[0.99] text-white font-extrabold text-base py-4 px-6 rounded-2xl shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer uppercase tracking-wider"
        >
          <Save className="w-5 h-5" />
          <span>Save Shop Settings & Logo</span>
        </button>
      </form>
    </div>
  );
};
