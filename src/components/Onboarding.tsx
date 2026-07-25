import React, { useState } from 'react';
import { TenantDoc } from '../types';
import {
  Mail,
  Copy,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Inbox,
  FileCheck2,
  Send,
  Building2
} from 'lucide-react';

interface OnboardingProps {
  tenant: TenantDoc;
  onCompleteOnboarding: () => void;
  onSendTestInvoice?: () => void;
}

export const Onboarding: React.FC<OnboardingProps> = ({
  tenant,
  onCompleteOnboarding,
  onSendTestInvoice,
}) => {
  const [copied, setCopied] = useState(false);
  const [sendingTest, setSendingTest] = useState(false);
  const [testSent, setTestSent] = useState(false);

  const handleCopyInbox = () => {
    navigator.clipboard.writeText(tenant.inboxAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSimulateTestInvoice = async () => {
    setSendingTest(true);
    setTimeout(() => {
      setSendingTest(false);
      setTestSent(true);
      if (onSendTestInvoice) {
        onSendTestInvoice();
      }
    }, 1200);
  };

  return (
    <div className="min-h-[85vh] flex flex-col justify-center items-center px-4 py-8 bg-[#E6DFCC] text-[#1C2620]">
      <div className="w-full max-w-xl bg-[#FAF7F0] border-2 border-[#1C2620]/20 rounded-2xl shadow-xl p-6 sm:p-10 space-y-8">
        
        {/* Welcome Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2E6B4E]/15 text-[#2E6B4E] font-extrabold text-xs tracking-wide uppercase border border-[#2E6B4E]/30">
            <Building2 className="w-3.5 h-3.5" />
            <span>Account Ready • Trial Plan</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold font-serif-ledger text-[#1C2620] tracking-tight">
            Welcome to Ledger, {tenant.name}!
          </h1>
          <p className="text-xs sm:text-sm text-[#1C2620]/70 font-sans max-w-md mx-auto">
            Your personal invoice inbox address has been provisioned and is ready to receive documents.
          </p>
        </div>

        {/* Forwarding Inbox Address Card */}
        <div className="bg-white border-2 border-[#1C2620]/20 p-5 sm:p-6 rounded-2xl shadow-sm space-y-3">
          <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#1C2620]/70">
            <span className="flex items-center gap-1.5 text-[#2E6B4E]">
              <Mail className="w-4 h-4" /> Your Forwarding Inbox Address
            </span>
            <span className="bg-[#2E6B4E]/10 text-[#2E6B4E] px-2 py-0.5 rounded text-[10px]">
              Active & Listening
            </span>
          </div>

          <div className="bg-[#E6DFCC]/40 border-2 border-[#2E6B4E]/30 p-3.5 rounded-xl flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <span className="font-mono-ledger font-semibold text-sm sm:text-base text-[#1C2620] break-all select-all">
              {tenant.inboxAddress}
            </span>
            <button
              onClick={handleCopyInbox}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 shrink-0 cursor-pointer ${
                copied
                  ? 'bg-[#2E6B4E] text-white shadow-sm'
                  : 'bg-white hover:bg-[#E6DFCC] text-[#1C2620] border border-[#1C2620]/20 shadow-sm'
              }`}
            >
              {copied ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-white" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-[#2E6B4E]" />
                  <span>Copy Address</span>
                </>
              )}
            </button>
          </div>
          <p className="text-[11px] text-[#1C2620]/60 italic text-left">
            💡 Forward any supplier PDFs or billing emails directly to this address.
          </p>
        </div>

        {/* How it Works - 3 Easy Steps */}
        <div className="space-y-3 text-left">
          <h2 className="text-xs font-bold uppercase tracking-wider text-[#1C2620]/70">
            How It Works
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="bg-white p-3.5 rounded-xl border border-[#1C2620]/10 shadow-xs space-y-1">
              <div className="w-7 h-7 rounded-lg bg-[#2E6B4E]/10 text-[#2E6B4E] font-extrabold text-xs flex items-center justify-center">
                1
              </div>
              <p className="font-bold text-xs text-[#1C2620]">Forward Invoices</p>
              <p className="text-[11px] text-[#1C2620]/60 leading-snug">
                Send PDFs or receipts to your dedicated inbox.
              </p>
            </div>

            <div className="bg-white p-3.5 rounded-xl border border-[#1C2620]/10 shadow-xs space-y-1">
              <div className="w-7 h-7 rounded-lg bg-[#2E6B4E]/10 text-[#2E6B4E] font-extrabold text-xs flex items-center justify-center">
                2
              </div>
              <p className="font-bold text-xs text-[#1C2620]">AI Auto-Parse</p>
              <p className="text-[11px] text-[#1C2620]/60 leading-snug">
                Line items, vendors, and totals are extracted instantly.
              </p>
            </div>

            <div className="bg-white p-3.5 rounded-xl border border-[#1C2620]/10 shadow-xs space-y-1">
              <div className="w-7 h-7 rounded-lg bg-[#2E6B4E]/10 text-[#2E6B4E] font-extrabold text-xs flex items-center justify-center">
                3
              </div>
              <p className="font-bold text-xs text-[#1C2620]">Review & Export</p>
              <p className="text-[11px] text-[#1C2620]/60 leading-snug">
                Approve extraction and export to Sheets or CSV.
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-2 space-y-3">
          <button
            onClick={onCompleteOnboarding}
            className="w-full bg-[#2E6B4E] hover:bg-[#23543d] active:scale-[0.99] text-white font-bold text-sm py-3.5 px-6 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#2E6B4E] focus:ring-offset-2"
          >
            <span>Go to Dashboard</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={handleSimulateTestInvoice}
            disabled={sendingTest || testSent}
            className="w-full bg-white hover:bg-[#E6DFCC]/40 text-[#1C2620] font-semibold text-xs py-2.5 px-4 rounded-xl border border-[#1C2620]/20 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
          >
            {sendingTest ? (
              <span>Sending sample invoice to inbox...</span>
            ) : testSent ? (
              <span className="text-[#2E6B4E] font-bold flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4" /> Sample invoice delivered to inbox!
              </span>
            ) : (
              <>
                <Send className="w-3.5 h-3.5 text-[#2E6B4E]" />
                <span>Send a sample test invoice to inbox</span>
              </>
            )}
          </button>
        </div>

      </div>
    </div>
  );
};
