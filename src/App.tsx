import React, { useState, useEffect } from 'react';
import { onAuthStateChanged, signOut, User } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db } from './lib/firebase';
import { Header } from './components/Header';
import { CreateInvoiceForm } from './components/CreateInvoiceForm';
import { InvoiceView } from './components/InvoiceView';
import { InvoiceList } from './components/InvoiceList';
import { ShopSettings } from './components/ShopSettings';
import { SignUp } from './components/SignUp';
import { Onboarding } from './components/Onboarding';
import { SimpleInvoice, ShopSettings as ShopSettingsType, TenantDoc } from './types';
import { DEFAULT_SHOP_SETTINGS, INITIAL_INVOICES } from './data/mockData';

export default function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [tenant, setTenant] = useState<TenantDoc | null>(null);

  const [shopSettings, setShopSettings] = useState<ShopSettingsType>(DEFAULT_SHOP_SETTINGS);
  const [invoices, setInvoices] = useState<SimpleInvoice[]>(INITIAL_INVOICES);

  // Tab & View Navigation
  const [activeTab, setActiveTab] = useState<'create' | 'list' | 'settings' | 'signup'>('create');
  const [viewMode, setViewMode] = useState<'app' | 'signup' | 'onboarding'>('create' as any);
  const [currentInvoice, setCurrentInvoice] = useState<SimpleInvoice | null>(null);

  // Listen for Firebase Auth state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      if (user) {
        try {
          const tenantRef = doc(db, 'tenants', user.uid);
          const snap = await getDoc(tenantRef);
          if (snap.exists()) {
            const fetchedTenant = snap.data() as TenantDoc;
            setTenant(fetchedTenant);
            setShopSettings((prev) => ({
              ...prev,
              shopName: fetchedTenant.name || prev.shopName,
            }));
          } else {
            // Fallback: create tenant if missing for Google sign in
            const inboxAddress = `biz-${user.uid.substring(0, 8).toLowerCase()}@inbox.yourapp.com`;
            const newTenant: TenantDoc = {
              id: user.uid,
              name: user.displayName || 'My Business',
              ownerUserId: user.uid,
              plan: 'trial',
              inboxAddress,
              createdAt: new Date().toISOString(),
            };
            await setDoc(tenantRef, newTenant);
            setTenant(newTenant);
          }
        } catch (err) {
          console.error('Error loading tenant profile:', err);
        }
      } else {
        setTenant(null);
      }
    });

    return () => unsubscribe();
  }, []);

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

  // Handler on successful Sign-Up
  const handleSignUpSuccess = (createdTenant: TenantDoc) => {
    setTenant(createdTenant);
    setShopSettings((prev) => ({
      ...prev,
      shopName: createdTenant.name || prev.shopName,
    }));
    // Redirect user to onboarding flow after successful sign-up
    setViewMode('onboarding');
  };

  const handleCompleteOnboarding = () => {
    setViewMode('app');
    setActiveTab('create');
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      setTenant(null);
      setViewMode('signup');
      setActiveTab('signup');
    } catch (e) {
      console.error('Sign out error:', e);
    }
  };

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

  // Generate Invoice handler
  const handleGenerateInvoice = async (invoiceFormData: any) => {
    try {
      const res = await fetch('/api/invoices', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...invoiceFormData,
          shopLogo: shopSettings.shopLogo,
          shopName: tenant?.name || shopSettings.shopName,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        const createdInv: SimpleInvoice = data.invoice;
        setInvoices((prev) => [createdInv, ...prev]);
        setCurrentInvoice(createdInv);
      } else {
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
          shopName: tenant?.name || shopSettings.shopName,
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
      {/* Header with Shop & User Account Info */}
      <Header
        shopSettings={shopSettings}
        activeTab={viewMode === 'signup' ? 'signup' : activeTab}
        onSelectTab={(tab) => {
          setCurrentInvoice(null);
          if (tab === 'signup') {
            setViewMode('signup');
          } else {
            setViewMode('app');
            setActiveTab(tab as 'create' | 'list' | 'settings');
          }
        }}
        currentUser={currentUser}
        tenant={tenant}
        onSignOut={handleSignOut}
      />

      {/* Main Container */}
      <main className="flex-1 w-full pb-10">
        {viewMode === 'signup' ? (
          /* Sign-Up Component */
          <SignUp onSignUpSuccess={handleSignUpSuccess} />
        ) : viewMode === 'onboarding' && tenant ? (
          /* Onboarding Flow displaying forwarding inbox address */
          <Onboarding
            tenant={tenant}
            onCompleteOnboarding={handleCompleteOnboarding}
          />
        ) : currentInvoice ? (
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
          /* Shop Owner Settings */
          <ShopSettings
            settings={shopSettings}
            onSaveSettings={handleSaveSettings}
          />
        )}
      </main>
    </div>
  );
}
