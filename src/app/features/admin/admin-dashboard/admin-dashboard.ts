import { Component, inject, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { AppointmentService } from '../../../data-access/services/appointment.service';
import { BillingService } from '../../../data-access/services/billing.service';
import { UserService } from '../../../data-access/services/user.service';
import { PharmacyService } from '../../../data-access/services/pharmacy.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [RouterLink, CurrencyPipe],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.scss',
})
export class AdminDashboard {
  private readonly appointmentService = inject(AppointmentService);
  private readonly billingService = inject(BillingService);
  private readonly userService = inject(UserService);
  private readonly pharmacyService = inject(PharmacyService);

  readonly totalPatients = computed(() => this.userService.countByRole('PATIENT'));
  readonly totalDoctors = computed(() => this.userService.countByRole('DOCTOR'));
  readonly totalAppointments = computed(() => this.appointmentService.appointments().length);
  readonly scheduledAppointments = computed(() =>
    this.appointmentService.appointments().filter(a => a.status === 'SCHEDULED' || a.status === 'CONFIRMED').length
  );
  readonly totalRevenue = computed(() => this.billingService.totalRevenue());
  readonly pendingAmount = computed(() => this.billingService.pendingAmount());
  readonly lowStockCount = computed(() => this.pharmacyService.getLowStock().length);
  readonly recentAppointments = computed(() =>
    [...this.appointmentService.appointments()]
      .sort((a, b) => b.date.localeCompare(a.date))
      .slice(0, 5)
  );
}
