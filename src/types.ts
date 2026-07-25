export interface LineItem {
  id: string;
  description: string;
  quantity: number;
  unit_price: number;
  amount: number;
}

export interface ShopSettings {
  shopName: string;
  shopLogo: string;
  shopPhone: string;
  shopAddress: string;
  shopEmail: string;
  taxRate: number; // e.g. 5% or 10%
  currencySymbol: string;
}

export interface SimpleInvoice {
  id: string;
  invoiceNumber: string;
  customerName: string;
  customerPhone?: string;
  customerAddress?: string;
  invoiceDate: string;
  dueDate: string;
  lineItems: LineItem[];
  subtotal: number;
  taxAmount: number;
  totalAmount: number;
  notes?: string;
  status: 'paid' | 'unpaid' | 'draft';
  createdAt: string;
  shopLogo: string;
  shopName: string;
}

export interface TenantDoc {
  id: string;
  name: string;
  ownerUserId: string;
  plan: 'trial' | string;
  inboxAddress: string;
  createdAt: string;
}


