import { SimpleInvoice, ShopSettings } from '../types';

export const DEFAULT_SHOP_SETTINGS: ShopSettings = {
  shopName: "Sunshine Corner Store",
  shopLogo: "https://images.unsplash.com/photo-1534723452862-4c874018d66d?w=150&auto=format&fit=crop&q=80",
  shopPhone: "+1 (555) 234-5678",
  shopAddress: "123 Main Street, Suite 4, Springfield",
  shopEmail: "hello@sunshinestore.com",
  taxRate: 10,
  currencySymbol: "$",
};

export const PRESET_LOGOS = [
  { name: "Grocery & Mart", url: "https://images.unsplash.com/photo-1534723452862-4c874018d66d?w=150&auto=format&fit=crop&q=80" },
  { name: "Coffee & Bakery", url: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=150&auto=format&fit=crop&q=80" },
  { name: "Tech & Repair", url: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=150&auto=format&fit=crop&q=80" },
  { name: "Flower & Garden", url: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=150&auto=format&fit=crop&q=80" },
  { name: "Fashion Boutique", url: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=150&auto=format&fit=crop&q=80" },
  { name: "General Goods", url: "https://images.unsplash.com/photo-1528698827591-e19ccd7bc23d?w=150&auto=format&fit=crop&q=80" },
];

export const INITIAL_INVOICES: SimpleInvoice[] = [
  {
    id: "inv-101",
    invoiceNumber: "INV-001",
    customerName: "John Doe",
    customerPhone: "+1 (555) 987-6543",
    customerAddress: "456 Oak Lane, Springfield",
    invoiceDate: "2026-07-24",
    dueDate: "2026-08-07",
    lineItems: [
      { id: "item-1", description: "Organic Milk (1 Gallon)", quantity: 2, unit_price: 4.50, amount: 9.00 },
      { id: "item-2", description: "Fresh Baked Bread", quantity: 1, unit_price: 3.50, amount: 3.50 },
      { id: "item-3", description: "Fresh Apples (Bag)", quantity: 1, unit_price: 5.00, amount: 5.00 },
    ],
    subtotal: 17.50,
    taxAmount: 1.75,
    totalAmount: 19.25,
    notes: "Thank you for shopping with us! Have a wonderful day!",
    status: "paid",
    createdAt: "2026-07-24T10:00:00Z",
    shopLogo: DEFAULT_SHOP_SETTINGS.shopLogo,
    shopName: DEFAULT_SHOP_SETTINGS.shopName,
  },
  {
    id: "inv-102",
    invoiceNumber: "INV-002",
    customerName: "Sarah Smith",
    customerPhone: "+1 (555) 321-7654",
    customerAddress: "789 Pine Road, Cityville",
    invoiceDate: "2026-07-23",
    dueDate: "2026-08-06",
    lineItems: [
      { id: "item-4", description: "Specialty Coffee Beans (500g)", quantity: 2, unit_price: 12.00, amount: 24.00 },
      { id: "item-5", description: "Ceramic Coffee Mug", quantity: 2, unit_price: 8.00, amount: 16.00 },
    ],
    subtotal: 40.00,
    taxAmount: 4.00,
    totalAmount: 44.00,
    notes: "Enjoy your morning coffee!",
    status: "paid",
    createdAt: "2026-07-23T14:30:00Z",
    shopLogo: DEFAULT_SHOP_SETTINGS.shopLogo,
    shopName: DEFAULT_SHOP_SETTINGS.shopName,
  }
];

