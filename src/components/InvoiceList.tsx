import React, { useState } from 'react';
import { SimpleInvoice } from '../types';
import { FilePlus, Search, Eye, Trash2, Calendar, User, DollarSign, Store } from 'lucide-react';

interface InvoiceListProps {
  invoices: SimpleInvoice[];
  onSelectInvoice: (invoice: SimpleInvoice) => void;
  onCreateNew: () => void;
  onDeleteInvoice: (id: string) => void;
}

export const InvoiceList: React.FC<InvoiceListProps> = ({
  invoices,
  onSelectInvoice,
  onCreateNew,
  onDeleteInvoice,
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = invoices.filter(
    (inv) =>
      inv.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inv.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-3xl mx-auto p-4 sm:p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">
            Generated Invoices
          </h2>
          <p className="text-xs text-slate-500">
            Total {invoices.length} invoices saved in shop database
          </p>
        </div>

        <button
          onClick={onCreateNew}
          className="bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs px-4 py-2.5 rounded-xl shadow-md flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          <FilePlus className="w-4 h-4" />
          <span>+ Create New Invoice</span>
        </button>
      </div>

      {/* Search Input */}
      <div className="relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
        <input
          type="text"
          placeholder="Search by customer name or invoice number..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-white border-2 border-slate-200 focus:border-emerald-500 rounded-2xl pl-10 pr-4 py-2.5 text-xs font-semibold text-slate-800 focus:outline-none shadow-sm transition-colors"
        />
      </div>

      {/* Invoice Cards List */}
      {filtered.length === 0 ? (
        <div className="bg-white p-8 text-center rounded-3xl border-2 border-dashed border-slate-200 text-slate-400 space-y-3">
          <Store className="w-12 h-12 mx-auto text-slate-300" />
          <p className="font-bold text-sm text-slate-600">No Invoices Found</p>
          <p className="text-xs text-slate-400">
            {searchTerm ? 'Try a different search query' : 'Click "Create New Invoice" to generate your first invoice!'}
          </p>
          {!searchTerm && (
            <button
              onClick={onCreateNew}
              className="bg-emerald-600 text-white font-bold text-xs px-4 py-2 rounded-xl inline-flex items-center gap-1 mt-2"
            >
              <FilePlus className="w-4 h-4" />
              <span>Create Invoice Now</span>
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((inv) => (
            <div
              key={inv.id}
              className="bg-white p-4 sm:p-5 rounded-2xl border-2 border-slate-200 hover:border-emerald-400 shadow-sm transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 group"
            >
              <div className="flex items-center gap-3.5">
                {inv.shopLogo ? (
                  <img
                    src={inv.shopLogo}
                    alt="Shop"
                    className="w-12 h-12 rounded-xl object-cover border border-slate-200 shrink-0"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-xl bg-slate-100 text-slate-400 flex items-center justify-center font-bold text-xs shrink-0">
                    <Store className="w-6 h-6" />
                  </div>
                )}

                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-black text-slate-900 text-sm">
                      {inv.customerName}
                    </span>
                    <span className="bg-slate-100 text-slate-700 font-mono text-[10px] font-bold px-2 py-0.5 rounded-md">
                      #{inv.invoiceNumber}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 text-xs text-slate-500 mt-1">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-slate-400" />
                      {inv.invoiceDate}
                    </span>
                    <span>•</span>
                    <span className="font-semibold text-slate-700">
                      {inv.lineItems?.length || 0} items
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-4 pt-3 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                <div className="text-left sm:text-right">
                  <span className="block text-[10px] font-bold text-slate-400 uppercase">
                    Amount
                  </span>
                  <span className="text-lg font-black text-emerald-600 font-mono">
                    ${inv.totalAmount?.toFixed(2)}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onSelectInvoice(inv)}
                    className="bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-bold text-xs px-3 py-2 rounded-xl flex items-center gap-1 transition-colors"
                  >
                    <Eye className="w-4 h-4" />
                    <span>View / Print</span>
                  </button>

                  <button
                    onClick={() => onDeleteInvoice(inv.id)}
                    className="text-slate-400 hover:text-red-500 p-2 hover:bg-red-50 rounded-xl transition-colors"
                    title="Delete invoice"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
