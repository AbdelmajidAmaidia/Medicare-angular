import { Injectable, signal } from '@angular/core';
import { Appointment, AppointmentStatus } from '../models/appointment.models';

const DEMO_APPOINTMENTS: Appointment[] = [
  {
    id: '1',
    patientId: 'p1',
    patientName: 'Alice Martin',
    doctorId: 'd1',
    doctorName: 'Dr. Dupont',
    date: '2026-03-25',
    time: '09:00',
    reason: 'Annual check-up',
    status: 'SCHEDULED',
  },
  {
    id: '2',
    patientId: 'p2',
    patientName: 'Bob Durand',
    doctorId: 'd1',
    doctorName: 'Dr. Dupont',
    date: '2026-03-26',
    time: '10:30',
    reason: 'Follow-up consultation',
    status: 'CONFIRMED',
  },
  {
    id: '3',
    patientId: 'p1',
    patientName: 'Alice Martin',
    doctorId: 'd2',
    doctorName: 'Dr. Bernard',
    date: '2026-03-20',
    time: '14:00',
    reason: 'Dermatology consultation',
    status: 'COMPLETED',
  },
];

@Injectable({ providedIn: 'root' })
export class AppointmentService {
  private _appointments = signal<Appointment[]>([...DEMO_APPOINTMENTS]);
  readonly appointments = this._appointments.asReadonly();

  getByPatient(patientId: string): Appointment[] {
    return this._appointments().filter(a => a.patientId === patientId);
  }

  updateStatus(id: string, status: AppointmentStatus): void {
    this._appointments.update(list =>
      list.map(a => (a.id === id ? { ...a, status } : a))
    );
  }

  add(appointment: Omit<Appointment, 'id'>): void {
    const newItem: Appointment = { ...appointment, id: crypto.randomUUID() };
    this._appointments.update(list => [...list, newItem]);
  }

  remove(id: string): void {
    this._appointments.update(list => list.filter(a => a.id !== id));
  }
}
