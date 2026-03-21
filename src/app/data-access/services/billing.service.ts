import { Injectable, signal } from '@angular/core';
import { Invoice, InvoiceLine, InvoiceStatus } from '../models/billing.models';

const DEMO_INVOICES: Invoice[] = [
  {
    id: 'inv-1',
    number: 'INV-2026-001',
    status: 'PAID',
    createdAt: '2026-03-01',
    total: 150,
    lines: [
      { id: 'l1', description: 'Consultation générale', quantity: 1, unitPrice: 80 },
      { id: 'l2', description: 'Analyse sanguine', quantity: 1, unitPrice: 70 },
    ],
  },
  {
    id: 'inv-2',
    number: 'INV-2026-002',
    status: 'ISSUED',
    createdAt: '2026-03-15',
    total: 200,
    lines: [
      { id: 'l3', description: 'Radiographie', quantity: 1, unitPrice: 120 },
      { id: 'l4', description: 'Consultation spécialiste', quantity: 1, unitPrice: 80 },
    ],
  },
  {
    id: 'inv-3',
    number: 'INV-2026-003',
    status: 'DRAFT',
    createdAt: '2026-03-20',
    total: 45,
    lines: [
      { id: 'l5', description: 'Ordonnance', quantity: 1, unitPrice: 45 },
    ],
  },
];

@Injectable({ providedIn: 'root' })
export class BillingService {
  private _invoices = signal<Invoice[]>([...DEMO_INVOICES]);
  readonly invoices = this._invoices.asReadonly();

  getById(id: string): Invoice | undefined {
    return this._invoices().find(inv => inv.id === id);
  }

  updateStatus(id: string, status: InvoiceStatus): void {
    this._invoices.update(list =>
      list.map(inv => (inv.id === id ? { ...inv, status } : inv))
    );
  }

  add(invoice: Omit<Invoice, 'id'>): void {
    const newInvoice: Invoice = { ...invoice, id: crypto.randomUUID() };
    this._invoices.update(list => [...list, newInvoice]);
  }

  totalRevenue(): number {
    return this._invoices()
      .filter(inv => inv.status === 'PAID')
      .reduce((sum, inv) => sum + inv.total, 0);
  }

  pendingAmount(): number {
    return this._invoices()
      .filter(inv => inv.status === 'ISSUED')
      .reduce((sum, inv) => sum + inv.total, 0);
  }
}
