import React from 'react';
import { SimpleInvoice, ShopSettings } from '../types';
import {
  Printer,
  PlusCircle,
  FileText,
  CheckCircle2,
  Share2,
  Store,
  ArrowLeft,
  Sparkles,
} from 'lucide-react';

interface InvoiceViewProps {
  invoice: SimpleInvoice;
  shopSettings: ShopSettings;
  onCreateNew: () => void;
  onViewList: () => void;
  onGoSettings: () => void;
}

export const InvoiceView: React.FC<InvoiceViewProps> = ({
  invoice,
  shopSettings,
  onCreateNew,
  onViewList,
  onGoSettings,
}) => {
  const handlePrint = () => {
    window.print();
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `Invoice ${invoice.invoiceNumber} from ${shopSettings.shopName}`,
        text: `Invoice #${invoice.invoiceNumber} for ${invoice.customerName} - Total: $${invoice.totalAmount}`,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(
        `Invoice #${invoice.invoiceNumber} - Total: $${invoice.totalAmount} for ${invoice.customerName}`
      );
      alert('Invoice details copied to clipboard!');
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-4 sm:p-6 pb-20">
      {/* Top Banner Actions */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3 mb-6 bg-slate-900 text-white p-4 rounded-2xl shadow-md">
        <button
          onClick={onViewList}
          className="text-xs font-bold text-slate-300 hover:text-white flex items-center gap-1 bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>All Invoices</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={handleShare}
            className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 border border-slate-700 transition-colors"
          >
            <Share2 className="w-3.5 h-3.5 text-sky-400" />
            <span>Share</span>
          </button>

          <button
            onClick={handlePrint}
            className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-4 py-1.5 rounded-lg text-xs font-extrabold flex items-center gap-1.5 transition-colors shadow-sm"
          >
            <Printer className="w-4 h-4" />
            <span>Print / Save PDF</span>
          </button>
        </div>
      </div>

      {/* Generated Success Ribbon */}
      <div className="no-print bg-emerald-100 border border-emerald-300 text-emerald-900 px-4 py-3 rounded-2xl mb-6 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-2.5">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <div>
            <p className="text-xs font-extrabold">Invoice Generated Properly!</p>
            <p className="text-[11px] text-emerald-700">Ready to print, download, or send to customer.</p>
          </div>
        </div>
        <button
          onClick={onCreateNew}
          className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-3 py-1.5 rounded-lg flex items-center gap-1 shadow-sm shrink-0"
        >
          <PlusCircle className="w-3.5 h-3.5" />
          <span>New Invoice</span>
        </button>
      </div>

      {/* PRINTABLE INVOICE PAPER SHEET */}
      <div className="bg-white p-6 sm:p-10 rounded-3xl border-2 border-slate-200 shadow-xl text-slate-800 font-sans relative overflow-hidden">
        {/* Paid Stamp Overlay */}
        <div className="absolute top-8 right-8 pointer-events-none opacity-20 transform rotate-12 border-4 border-emerald-600 text-emerald-600 font-black text-2xl px-4 py-1 rounded-lg uppercase tracking-widest">
          PAID IN FULL
        </div>

        {/* HEADER WITH SHOP LOGO */}
        <div className="flex flex-col sm:flex-row justify-between items-start gap-4 border-b-2 border-slate-100 pb-6 mb-6">
          <div className="flex items-center gap-4">
            {shopSettings.shopLogo ? (
              <img
                src={shopSettings.shopLogo}
                alt={shopSettings.shopName}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-2 border-slate-200 shadow-sm shrink-0"
              />
            ) : (
              <div
                onClick={onGoSettings}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-emerald-50 text-emerald-600 flex flex-col items-center justify-center border-2 border-dashed border-emerald-300 cursor-pointer shrink-0 hover:bg-emerald-100"
              >
                <Store className="w-8 h-8" />
                <span className="text-[9px] font-bold mt-1">+ Add Logo</span>
              </div>
            )}

            <div>
              <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                {shopSettings.shopName || 'My Shop'}
              </h1>
              {shopSettings.shopAddress && (
                <p className="text-xs text-slate-500 font-medium">{shopSettings.shopAddress}</p>
              )}
              {shopSettings.shopPhone && (
                <p className="text-xs text-slate-500 font-medium">Phone: {shopSettings.shopPhone}</p>
              )}
              {shopSettings.shopEmail && (
                <p className="text-xs text-slate-500 font-medium">{shopSettings.shopEmail}</p>
              )}
            </div>
          </div>

          <div className="text-left sm:text-right w-full sm:w-auto">
            <span className="inline-block bg-slate-900 text-emerald-400 font-mono text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2">
              INVOICE
            </span>
            <p className="text-sm font-extrabold text-slate-900">
              #{invoice.invoiceNumber}
            </p>
            <p className="text-xs text-slate-500">
              Date: <span className="font-semibold text-slate-700">{invoice.invoiceDate}</span>
            </p>
            <p className="text-xs text-slate-500">
              Due Date: <span className="font-semibold text-slate-700">{invoice.dueDate}</span>
            </p>
          </div>
        </div>

        {/* BILLED TO CUSTOMER DETAILS */}
        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 mb-6">
          <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider mb-1">
            Billed To Customer
          </p>
          <p className="text-base font-extrabold text-slate-900">{invoice.customerName}</p>
          {invoice.customerPhone && (
            <p className="text-xs text-slate-600">Phone: {invoice.customerPhone}</p>
          )}
          {invoice.customerAddress && (
            <p className="text-xs text-slate-600">Address: {invoice.customerAddress}</p>
          )}
        </div>

        {/* LINE ITEMS TABLE */}
        <div className="overflow-x-auto mb-6">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b-2 border-slate-200 text-slate-500 font-bold uppercase text-[10px] tracking-wider">
                <th className="py-2.5 px-2">#</th>
                <th className="py-2.5 px-2">Item Description</th>
                <th className="py-2.5 px-2 text-center">Qty</th>
                <th className="py-2.5 px-2 text-right">Price</th>
                <th className="py-2.5 px-2 text-right">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium text-slate-800">
              {invoice.lineItems.map((item, idx) => (
                <tr key={item.id || idx}>
                  <td className="py-3 px-2 text-slate-400 font-mono">{idx + 1}</td>
                  <td className="py-3 px-2 font-bold text-slate-900">{item.description}</td>
                  <td className="py-3 px-2 text-center font-bold">{item.quantity}</td>
                  <td className="py-3 px-2 text-right font-mono">${item.unit_price?.toFixed(2)}</td>
                  <td className="py-3 px-2 text-right font-extrabold font-mono text-slate-900">
                    ${item.amount?.toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* SUMMARY TOTALS */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 border-t-2 border-slate-100 pt-4">
          <div className="text-xs text-slate-500 max-w-xs">
            {invoice.notes && (
              <>
                <p className="font-bold text-slate-700 uppercase text-[10px] tracking-wider mb-1">
                  Notes / Payment Info:
                </p>
                <p className="bg-slate-50 p-2.5 rounded-xl border border-slate-200 italic">
                  "{invoice.notes}"
                </p>
              </>
            )}
          </div>

          <div className="w-full sm:w-60 space-y-2 text-xs">
            <div className="flex justify-between text-slate-600">
              <span>Subtotal:</span>
              <span className="font-bold font-mono">${invoice.subtotal?.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Tax ({shopSettings.taxRate}%):</span>
              <span className="font-bold font-mono">${invoice.taxAmount?.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center text-lg font-black text-slate-900 border-t-2 border-slate-900 pt-2">
              <span>TOTAL DUE:</span>
              <span className="text-emerald-600 font-mono">${invoice.totalAmount?.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* FOOTER */}
        <div className="mt-10 pt-4 border-t border-slate-100 text-center text-[10px] text-slate-400 font-semibold">
          Thank you for your business with {shopSettings.shopName || 'our shop'}!
        </div>
      </div>

      {/* Quick Action Footer Buttons */}
      <div className="no-print mt-6 flex flex-wrap items-center justify-center gap-3">
        <button
          onClick={onCreateNew}
          className="bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs py-3 px-5 rounded-xl flex items-center gap-2 shadow-md transition-colors"
        >
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span>Create Another Invoice</span>
        </button>

        <button
          onClick={onViewList}
          className="bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs py-3 px-5 rounded-xl flex items-center gap-2 border border-slate-700 transition-colors"
        >
          <FileText className="w-4 h-4" />
          <span>View All Invoices</span>
        </button>
      </div>
    </div>
  );
};
