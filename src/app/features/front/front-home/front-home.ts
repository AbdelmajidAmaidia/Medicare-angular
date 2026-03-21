import { Component, inject, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../core/auth/auth.service';
import { AppointmentService } from '../../../data-access/services/appointment.service';

@Component({
  selector: 'app-front-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './front-home.html',
  styleUrl: './front-home.scss',
})
export class FrontHome {
  readonly auth = inject(AuthService);
  readonly currentUser = this.auth.user;
  private readonly appointmentService = inject(AppointmentService);

  readonly upcomingAppointments = computed(() =>
    this.appointmentService
      .appointments()
      .filter(a => a.status === 'SCHEDULED' || a.status === 'CONFIRMED')
      .slice(0, 3)
  );
}
