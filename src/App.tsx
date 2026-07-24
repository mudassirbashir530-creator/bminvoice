import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { CreateInvoiceForm } from './components/CreateInvoiceForm';
import { InvoiceView } from './components/InvoiceView';
import { InvoiceList } from './components/InvoiceList';
import { ShopSettings } from './components/ShopSettings';
import { SimpleInvoice, ShopSettings as ShopSettingsType } from './types';
import { DEFAULT_SHOP_SETTINGS, INITIAL_INVOICES } from './data/mockData';

export default function App() {
  const [shopSettings, setShopSettings] = useState<ShopSettingsType>(DEFAULT_SHOP_SETTINGS);
  const [invoices, setInvoices] = useState<SimpleInvoice[]>(INITIAL_INVOICES);
  const [activeTab, setActiveTab] = useState<'create' | 'list' | 'settings'>('create');
  const [currentInvoice, setCurrentInvoice] = useState<SimpleInvoice | null>(null);

  // Load Shop Settings & Invoices from API
  useEffect(() => {
    fetch('/api/shop-settings')
      .then((res) => res.json())
      .then((data) => {
        if (data.settings) {
          setShopSettings(data.settings);
        }
      })
      .catch((err) => console.error('Error fetching shop settings:', err));

    fetch('/api/invoices')
      .then((res) => res.json())
      .then((data) => {
        if (data.invoices && data.invoices.length > 0) {
          setInvoices(data.invoices);
        }
      })
      .catch((err) => console.error('Error fetching invoices:', err));
  }, []);

  // Save / Update Shop Settings & Logo
  const handleSaveSettings = async (newSettings: ShopSettingsType) => {
    setShopSettings(newSettings);
    try {
      await fetch('/api/shop-settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newSettings),
      });
    } catch (e) {
      console.error('Failed to save settings to server:', e);
    }
  };

  // Workflow Step 2 -> 3: User clicks "GENERATE INVOICE"
  const handleGenerateInvoice = async (invoiceFormData: any) => {
    try {
      const res = await fetch('/api/invoices', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...invoiceFormData,
          shopLogo: shopSettings.shopLogo,
          shopName: shopSettings.shopName,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        const createdInv: SimpleInvoice = data.invoice;
        setInvoices((prev) => [createdInv, ...prev]);
        setCurrentInvoice(createdInv);
      } else {
        // Fallback local create if offline
        const localInv: SimpleInvoice = {
          id: `inv-${Date.now()}`,
          invoiceNumber: `INV-00${invoices.length + 1}`,
          customerName: invoiceFormData.customerName,
          customerPhone: invoiceFormData.customerPhone,
          customerAddress: invoiceFormData.customerAddress,
          invoiceDate: invoiceFormData.invoiceDate,
          dueDate: invoiceFormData.dueDate,
          lineItems: invoiceFormData.lineItems,
          subtotal: invoiceFormData.lineItems.reduce((s: number, i: any) => s + (i.amount || 0), 0),
          taxAmount: +((invoiceFormData.lineItems.reduce((s: number, i: any) => s + (i.amount || 0), 0)) * (shopSettings.taxRate / 100)).toFixed(2),
          totalAmount: +((invoiceFormData.lineItems.reduce((s: number, i: any) => s + (i.amount || 0), 0)) * (1 + shopSettings.taxRate / 100)).toFixed(2),
          notes: invoiceFormData.notes,
          status: 'paid',
          createdAt: new Date().toISOString(),
          shopLogo: shopSettings.shopLogo,
          shopName: shopSettings.shopName,
        };
        setInvoices((prev) => [localInv, ...prev]);
        setCurrentInvoice(localInv);
      }
    } catch (e) {
      console.error('Generation error, using fallback:', e);
    }
  };

  const handleDeleteInvoice = async (id: string) => {
    setInvoices((prev) => prev.filter((i) => i.id !== id));
    if (currentInvoice?.id === id) {
      setCurrentInvoice(null);
    }
    try {
      await fetch(`/api/invoices/${id}`, { method: 'DELETE' });
    } catch (e) {
      console.error('Failed to delete invoice:', e);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 font-sans flex flex-col selection:bg-emerald-500 selection:text-white">
      {/* Header with Shop Branding */}
      <Header
        shopSettings={shopSettings}
        activeTab={currentInvoice ? 'create' : activeTab}
        onSelectTab={(tab) => {
          setCurrentInvoice(null);
          setActiveTab(tab);
        }}
      />

      {/* Main View Container */}
      <main className="flex-1 w-full pb-10">
        {currentInvoice ? (
          /* Step 3: Display Generated Invoice */
          <InvoiceView
            invoice={currentInvoice}
            shopSettings={shopSettings}
            onCreateNew={() => {
              setCurrentInvoice(null);
              setActiveTab('create');
            }}
            onViewList={() => {
              setCurrentInvoice(null);
              setActiveTab('list');
            }}
            onGoSettings={() => {
              setCurrentInvoice(null);
              setActiveTab('settings');
            }}
          />
        ) : activeTab === 'create' ? (
          /* Step 1 & 2: Fill Details & Generate Invoice */
          <CreateInvoiceForm
            shopSettings={shopSettings}
            onGenerateInvoice={handleGenerateInvoice}
          />
        ) : activeTab === 'list' ? (
          /* List All Generated Invoices */
          <InvoiceList
            invoices={invoices}
            onSelectInvoice={(inv) => setCurrentInvoice(inv)}
            onCreateNew={() => {
              setCurrentInvoice(null);
              setActiveTab('create');
            }}
            onDeleteInvoice={handleDeleteInvoice}
          />
        ) : (
          /* Shop Owner Settings (Logo Setup) */
          <ShopSettings
            settings={shopSettings}
            onSaveSettings={handleSaveSettings}
          />
        )}
      </main>
    </div>
  );
}
