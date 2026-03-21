import { Component, inject, computed, signal } from '@angular/core';
import { AppointmentService } from '../../../../data-access/services/appointment.service';
import { AppointmentStatus } from '../../../../data-access/models/appointment.models';

@Component({
  selector: 'app-front-appointments',
  standalone: true,
  imports: [],
  templateUrl: './front-appointments.html',
  styleUrl: './front-appointments.scss',
})
export class FrontAppointments {
  private readonly appointmentService = inject(AppointmentService);

  readonly appointments = this.appointmentService.appointments;
  readonly filterTabs: readonly (AppointmentStatus | 'ALL')[] = ['ALL', 'SCHEDULED', 'CONFIRMED', 'COMPLETED', 'CANCELLED'];

  readonly filterStatus = signal<AppointmentStatus | 'ALL'>('ALL');

  readonly filteredAppointments = computed(() => {
    const status = this.filterStatus();
    return status === 'ALL'
      ? this.appointments()
      : this.appointments().filter(a => a.status === status);
  });

  setFilter(status: AppointmentStatus | 'ALL'): void {
    this.filterStatus.set(status);
  }

  cancel(id: string): void {
    this.appointmentService.updateStatus(id, 'CANCELLED');
  }
}
