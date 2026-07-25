import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import dotenv from 'dotenv';
import { INITIAL_INVOICES, DEFAULT_SHOP_SETTINGS } from './src/data/mockData';
import { SimpleInvoice, ShopSettings } from './src/types';

dotenv.config();

let shopSettings: ShopSettings = { ...DEFAULT_SHOP_SETTINGS };
let invoicesList: SimpleInvoice[] = [...INITIAL_INVOICES];

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '25mb' }));

  // Google Search Console Verification File
  app.get('/google65f1603c86471867.html', (req, res) => {
    res.type('text/html').send('google-site-verification: google65f1603c86471867.html');
  });

  // API Routes
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  // Get Shop Settings
  app.get('/api/shop-settings', (req, res) => {
    res.json({ settings: shopSettings });
  });

  // Update Shop Settings (including shop logo & shop name)
  app.post('/api/shop-settings', (req, res) => {
    const updates = req.body;
    shopSettings = {
      ...shopSettings,
      ...updates,
    };
    res.json({ success: true, settings: shopSettings });
  });

  // Get Invoices
  app.get('/api/invoices', (req, res) => {
    res.json({ invoices: invoicesList, shopSettings });
  });

  // Get Single Invoice
  app.get('/api/invoices/:id', (req, res) => {
    const inv = invoicesList.find(i => i.id === req.params.id);
    if (!inv) {
      return res.status(404).json({ error: 'Invoice not found' });
    }
    res.json({ invoice: inv });
  });

  // Create / Generate New Invoice
  app.post('/api/invoices', (req, res) => {
    const {
      customerName,
      customerPhone,
      customerAddress,
      lineItems,
      taxRate,
      notes,
      invoiceNumber,
      invoiceDate,
      dueDate,
    } = req.body;

    const items = lineItems && lineItems.length > 0 ? lineItems : [
      { id: 'item-1', description: 'Item 1', quantity: 1, unit_price: 10, amount: 10 }
    ];

    const subtotal = items.reduce((sum: number, item: any) => sum + (Number(item.amount) || 0), 0);
    const rate = taxRate !== undefined ? Number(taxRate) : shopSettings.taxRate;
    const taxAmount = +(subtotal * (rate / 100)).toFixed(2);
    const totalAmount = +(subtotal + taxAmount).toFixed(2);

    const newInv: SimpleInvoice = {
      id: `inv-${Date.now()}`,
      invoiceNumber: invoiceNumber || `INV-00${invoicesList.length + 1}`,
      customerName: customerName || 'Valued Customer',
      customerPhone: customerPhone || '',
      customerAddress: customerAddress || '',
      invoiceDate: invoiceDate || new Date().toISOString().split('T')[0],
      dueDate: dueDate || new Date(Date.now() + 14 * 86400000).toISOString().split('T')[0],
      lineItems: items,
      subtotal: +subtotal.toFixed(2),
      taxAmount,
      totalAmount,
      notes: notes || 'Thank you for your business!',
      status: 'paid',
      createdAt: new Date().toISOString(),
      shopLogo: shopSettings.shopLogo,
      shopName: shopSettings.shopName,
    };

    invoicesList.unshift(newInv);
    res.json({ success: true, invoice: newInv });
  });

  // Delete Invoice
  app.delete('/api/invoices/:id', (req, res) => {
    invoicesList = invoicesList.filter(i => i.id !== req.params.id);
    res.json({ success: true });
  });

  // Vite middleware for dev
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Simple Invoice App running on http://0.0.0.0:${PORT}`);
  });
}

startServer();

