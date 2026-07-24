import React, { useState } from 'react';
import { LineItem, ShopSettings } from '../types';
import { Plus, Trash2, Sparkles, User, Calendar, DollarSign, FileCheck } from 'lucide-react';

interface CreateInvoiceFormProps {
  shopSettings: ShopSettings;
  onGenerateInvoice: (invoiceData: any) => void;
}

export const CreateInvoiceForm: React.FC<CreateInvoiceFormProps> = ({
  shopSettings,
  onGenerateInvoice,
}) => {
  const todayStr = new Date().toISOString().split('T')[0];
  const defaultDueDateStr = new Date(Date.now() + 14 * 86400000).toISOString().split('T')[0];

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [invoiceDate, setInvoiceDate] = useState(todayStr);
  const [dueDate, setDueDate] = useState(defaultDueDateStr);
  const [taxRate, setTaxRate] = useState<number>(shopSettings.taxRate || 10);
  const [notes, setNotes] = useState('Thank you for shopping with us!');

  const [lineItems, setLineItems] = useState<LineItem[]>([
    { id: 'item-1', description: 'Item / Service 1', quantity: 1, unit_price: 10.0, amount: 10.0 },
  ]);

  const handleLineItemChange = (index: number, field: keyof LineItem, val: any) => {
    const updated = [...lineItems];
    const item = { ...updated[index], [field]: val };

    if (field === 'quantity' || field === 'unit_price') {
      const qty = field === 'quantity' ? Number(val) || 0 : item.quantity;
      const price = field === 'unit_price' ? Number(val) || 0 : item.unit_price;
      item.amount = +(qty * price).toFixed(2);
    }

    updated[index] = item;
    setLineItems(updated);
  };

  const handleAddItem = () => {
    const newItem: LineItem = {
      id: `item-${Date.now()}`,
      description: '',
      quantity: 1,
      unit_price: 0,
      amount: 0,
    };
    setLineItems([...lineItems, newItem]);
  };

  const handleRemoveItem = (index: number) => {
    if (lineItems.length === 1) return;
    setLineItems(lineItems.filter((_, i) => i !== index));
  };

  const subtotal = lineItems.reduce((sum, item) => sum + (item.amount || 0), 0);
  const taxAmount = +(subtotal * ((taxRate || 0) / 100)).toFixed(2);
  const totalAmount = +(subtotal + taxAmount).toFixed(2);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim()) {
      alert('Please enter the customer name!');
      return;
    }

    onGenerateInvoice({
      customerName,
      customerPhone,
      customerAddress,
      invoiceDate,
      dueDate,
      lineItems,
      taxRate,
      notes,
    });
  };

  return (
    <div className="max-w-2xl mx-auto p-4 sm:p-6">
      {/* Title */}
      <div className="mb-6 text-center">
        <span className="inline-block bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full mb-2">
          Step 1: Fill Details & Step 2: Click Generate
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Create New Invoice
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Simple form for your shop — {shopSettings.shopName || 'My Shop'}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Customer Information Card */}
        <div className="bg-white p-5 rounded-2xl border-2 border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center gap-2 text-emerald-700 font-bold text-sm border-b border-slate-100 pb-2">
            <User className="w-4 h-4" />
            <span>Customer Details</span>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Customer Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              placeholder="e.g. John Doe"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              className="w-full bg-slate-50 border-2 border-slate-200 focus:border-emerald-500 focus:bg-white rounded-xl p-3 text-sm font-semibold text-slate-800 focus:outline-none transition-colors"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Phone Number (Optional)
              </label>
              <input
                type="text"
                placeholder="e.g. +1 555-0192"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                className="w-full bg-slate-50 border-2 border-slate-200 focus:border-emerald-500 focus:bg-white rounded-xl p-3 text-sm text-slate-800 focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Address (Optional)
              </label>
              <input
                type="text"
                placeholder="e.g. 123 Main St"
                value={customerAddress}
                onChange={(e) => setCustomerAddress(e.target.value)}
                className="w-full bg-slate-50 border-2 border-slate-200 focus:border-emerald-500 focus:bg-white rounded-xl p-3 text-sm text-slate-800 focus:outline-none transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Invoice Dates Card */}
        <div className="bg-white p-5 rounded-2xl border-2 border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center gap-2 text-emerald-700 font-bold text-sm border-b border-slate-100 pb-2">
            <Calendar className="w-4 h-4" />
            <span>Invoice Dates</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Invoice Date
              </label>
              <input
                type="date"
                value={invoiceDate}
                onChange={(e) => setInvoiceDate(e.target.value)}
                className="w-full bg-slate-50 border-2 border-slate-200 focus:border-emerald-500 focus:bg-white rounded-xl p-3 text-sm text-slate-800 focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Due Date
              </label>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full bg-slate-50 border-2 border-slate-200 focus:border-emerald-500 focus:bg-white rounded-xl p-3 text-sm text-slate-800 focus:outline-none transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Line Items Card */}
        <div className="bg-white p-5 rounded-2xl border-2 border-slate-200 shadow-sm space-y-4">
          <div className="flex justify-between items-center border-b border-slate-100 pb-2">
            <div className="flex items-center gap-2 text-emerald-700 font-bold text-sm">
              <DollarSign className="w-4 h-4" />
              <span>Items / Products</span>
            </div>
            <button
              type="button"
              onClick={handleAddItem}
              className="bg-emerald-50 hover:bg-emerald-100 text-emerald-700 px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Add Item</span>
            </button>
          </div>

          <div className="space-y-3">
            {lineItems.map((item, idx) => (
              <div
                key={item.id || idx}
                className="bg-slate-50 p-3 rounded-xl border border-slate-200 flex flex-col sm:flex-row items-stretch sm:items-center gap-2"
              >
                <div className="flex-1">
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-0.5">
                    Item Name
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Coffee, Bread, Service"
                    value={item.description}
                    onChange={(e) => handleLineItemChange(idx, 'description', e.target.value)}
                    className="w-full bg-white border border-slate-200 focus:border-emerald-500 rounded-lg p-2 text-xs font-semibold text-slate-800 focus:outline-none"
                  />
                </div>

                <div className="w-full sm:w-20">
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-0.5 text-center">
                    Qty
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={(e) => handleLineItemChange(idx, 'quantity', e.target.value)}
                    className="w-full bg-white border border-slate-200 focus:border-emerald-500 rounded-lg p-2 text-xs text-center font-bold text-slate-800 focus:outline-none"
                  />
                </div>

                <div className="w-full sm:w-28">
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-0.5 text-right">
                    Price ($)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={item.unit_price}
                    onChange={(e) => handleLineItemChange(idx, 'unit_price', e.target.value)}
                    className="w-full bg-white border border-slate-200 focus:border-emerald-500 rounded-lg p-2 text-xs text-right font-bold text-slate-800 focus:outline-none"
                  />
                </div>

                <div className="w-full sm:w-28 text-right sm:self-end pb-2">
                  <span className="block text-[10px] font-bold text-slate-400 uppercase">
                    Total
                  </span>
                  <span className="text-sm font-extrabold text-slate-900">
                    ${item.amount?.toFixed(2)}
                  </span>
                </div>

                {lineItems.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleRemoveItem(idx)}
                    className="text-red-500 hover:bg-red-50 p-2 rounded-lg transition-colors self-end sm:self-center"
                    title="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* Tax & Summary Calculation */}
          <div className="bg-emerald-50/60 p-4 rounded-xl border border-emerald-100 space-y-2 mt-4">
            <div className="flex justify-between items-center text-xs text-slate-600">
              <span>Subtotal:</span>
              <span className="font-bold text-slate-800">${subtotal.toFixed(2)}</span>
            </div>

            <div className="flex justify-between items-center text-xs text-slate-600">
              <div className="flex items-center gap-1">
                <span>Tax Rate (%):</span>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={taxRate}
                  onChange={(e) => setTaxRate(Number(e.target.value) || 0)}
                  className="w-14 bg-white border border-slate-300 rounded px-1.5 py-0.5 text-center text-xs font-bold text-slate-800 focus:outline-none"
                />
              </div>
              <span className="font-bold text-slate-800">${taxAmount.toFixed(2)}</span>
            </div>

            <div className="flex justify-between items-center text-base sm:text-lg font-extrabold text-slate-900 border-t border-emerald-200 pt-2">
              <span>Grand Total:</span>
              <span className="text-emerald-700">${totalAmount.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Notes / Message */}
        <div className="bg-white p-5 rounded-2xl border-2 border-slate-200 shadow-sm">
          <label className="block text-xs font-bold text-slate-700 mb-1">
            Note to Customer (Optional)
          </label>
          <input
            type="text"
            placeholder="e.g. Thank you for your visit!"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full bg-slate-50 border-2 border-slate-200 focus:border-emerald-500 focus:bg-white rounded-xl p-3 text-sm text-slate-800 focus:outline-none transition-colors"
          />
        </div>

        {/* STEP 2: GENERATE INVOICE BUTTON */}
        <button
          type="submit"
          className="w-full bg-emerald-600 hover:bg-emerald-500 active:scale-[0.99] text-white font-extrabold text-base sm:text-lg py-4 px-6 rounded-2xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 cursor-pointer uppercase tracking-wider"
        >
          <Sparkles className="w-5 h-5 text-amber-300" />
          <span>GENERATE INVOICE</span>
        </button>
      </form>
    </div>
  );
};
