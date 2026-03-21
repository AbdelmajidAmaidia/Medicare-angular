import { Component, inject, computed, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { PharmacyService } from '../../../../data-access/services/pharmacy.service';

@Component({
  selector: 'app-admin-pharmacy',
  standalone: true,
  imports: [CurrencyPipe],
  templateUrl: './admin-pharmacy.html',
  styleUrl: './admin-pharmacy.scss',
})
export class AdminPharmacy {
  private readonly pharmacyService = inject(PharmacyService);

  readonly medications = this.pharmacyService.medications;
  readonly lowStockItems = computed(() => this.pharmacyService.getLowStock());
  readonly totalItems = computed(() => this.medications().length);

  readonly searchQuery = signal('');

  readonly filteredMedications = computed(() => {
    const query = this.searchQuery().toLowerCase();
    return query
      ? this.medications().filter(
          m =>
            m.name.toLowerCase().includes(query) ||
            m.category.toLowerCase().includes(query)
        )
      : this.medications();
  });

  setSearch(value: string): void {
    this.searchQuery.set(value);
  }

  isLowStock(quantity: number): boolean {
    return quantity <= 20;
  }
}
