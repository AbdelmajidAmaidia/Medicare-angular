import { Component, inject, computed, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { BillingService } from '../../../../data-access/services/billing.service';

@Component({
  selector: 'app-front-billing',
  standalone: true,
  imports: [CurrencyPipe],
  templateUrl: './front-billing.html',
  styleUrl: './front-billing.scss',
})
export class FrontBilling {
  private readonly billingService = inject(BillingService);

  readonly invoices = this.billingService.invoices;
  readonly totalPaid = computed(() => this.billingService.totalRevenue());
  readonly totalPending = computed(() => this.billingService.pendingAmount());

  private readonly _expandedId = signal('');

  isExpanded(id: string): boolean {
    return this._expandedId() === id;
  }

  toggleExpand(id: string): void {
    this._expandedId.set(this._expandedId() === id ? '' : id);
  }
}
