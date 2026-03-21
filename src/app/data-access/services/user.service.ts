import { Injectable, signal } from '@angular/core';
import { AppUser, UserStatus } from '../models/identity.models';

const DEMO_USERS: AppUser[] = [
  {
    id: 'u1',
    fullName: 'Alice Martin',
    email: 'alice.martin@medicare.local',
    status: 'ACTIVE',
    roles: ['PATIENT'],
  },
  {
    id: 'u2',
    fullName: 'Dr. Dupont',
    email: 'dupont@medicare.local',
    status: 'ACTIVE',
    roles: ['DOCTOR'],
  },
  {
    id: 'u3',
    fullName: 'Dr. Bernard',
    email: 'bernard@medicare.local',
    status: 'ACTIVE',
    roles: ['DOCTOR'],
  },
  {
    id: 'u4',
    fullName: 'Bob Durand',
    email: 'bob.durand@medicare.local',
    status: 'ACTIVE',
    roles: ['PATIENT'],
  },
  {
    id: 'u5',
    fullName: 'Claire Fontaine',
    email: 'claire.fontaine@medicare.local',
    status: 'SUSPENDED',
    roles: ['PATIENT'],
  },
];

@Injectable({ providedIn: 'root' })
export class UserService {
  private _users = signal<AppUser[]>([...DEMO_USERS]);
  readonly users = this._users.asReadonly();

  getById(id: string): AppUser | undefined {
    return this._users().find(u => u.id === id);
  }

  updateStatus(id: string, status: UserStatus): void {
    this._users.update(list =>
      list.map(u => (u.id === id ? { ...u, status } : u))
    );
  }

  countByRole(role: string): number {
    return this._users().filter(u => u.roles.includes(role)).length;
  }
}
