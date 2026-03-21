import { Component, inject, computed, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { BillingService } from '../../../../data-access/services/billing.service';
import { InvoiceStatus } from '../../../../data-access/models/billing.models';

@Component({
  selector: 'app-admin-billing',
  standalone: true,
  imports: [CurrencyPipe],
  templateUrl: './admin-billing.html',
  styleUrl: './admin-billing.scss',
})
export class AdminBilling {
  private readonly billingService = inject(BillingService);

  readonly invoices = this.billingService.invoices;
  readonly totalRevenue = computed(() => this.billingService.totalRevenue());
  readonly pendingAmount = computed(() => this.billingService.pendingAmount());
  readonly totalInvoices = computed(() => this.invoices().length);

  readonly filterTabs: readonly (InvoiceStatus | 'ALL')[] = ['ALL', 'DRAFT', 'ISSUED', 'PAID', 'CANCELLED'];

  readonly filterStatus = signal<InvoiceStatus | 'ALL'>('ALL');

  readonly filteredInvoices = computed(() => {
    const status = this.filterStatus();
    return status === 'ALL'
      ? this.invoices()
      : this.invoices().filter(inv => inv.status === status);
  });

  setFilter(status: InvoiceStatus | 'ALL'): void {
    this.filterStatus.set(status);
  }

  markAsPaid(id: string): void {
    this.billingService.updateStatus(id, 'PAID');
  }

  markAsCancelled(id: string): void {
    this.billingService.updateStatus(id, 'CANCELLED');
  }
}
