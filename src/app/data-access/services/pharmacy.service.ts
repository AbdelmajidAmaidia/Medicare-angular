import { Injectable, signal } from '@angular/core';
import { Medication } from '../models/pharmacy.models';

const DEMO_MEDICATIONS: Medication[] = [
  {
    id: 'm1',
    name: 'Paracétamol 500mg',
    category: 'ANALGESIC',
    stockQuantity: 250,
    unitPrice: 2.5,
    supplier: 'Pharma SA',
  },
  {
    id: 'm2',
    name: 'Amoxicilline 500mg',
    category: 'ANTIBIOTIC',
    stockQuantity: 80,
    unitPrice: 8.0,
    supplier: 'MediCorp',
  },
  {
    id: 'm3',
    name: 'Cétirizine 10mg',
    category: 'ANTIHISTAMINE',
    stockQuantity: 120,
    unitPrice: 5.5,
    supplier: 'Pharma SA',
  },
  {
    id: 'm4',
    name: 'Metformine 850mg',
    category: 'DIABETES',
    stockQuantity: 60,
    unitPrice: 3.75,
    supplier: 'DiabetCare',
  },
  {
    id: 'm5',
    name: 'Amlodipine 5mg',
    category: 'CARDIOVASCULAR',
    stockQuantity: 15,
    unitPrice: 12.0,
    supplier: 'CardioMed',
  },
];

@Injectable({ providedIn: 'root' })
export class PharmacyService {
  private _medications = signal<Medication[]>([...DEMO_MEDICATIONS]);
  readonly medications = this._medications.asReadonly();

  getLowStock(threshold = 20): Medication[] {
    return this._medications().filter(m => m.stockQuantity <= threshold);
  }

  updateStock(id: string, quantity: number): void {
    this._medications.update(list =>
      list.map(m => (m.id === id ? { ...m, stockQuantity: quantity } : m))
    );
  }

  add(medication: Omit<Medication, 'id'>): void {
    const newItem: Medication = { ...medication, id: crypto.randomUUID() };
    this._medications.update(list => [...list, newItem]);
  }

  remove(id: string): void {
    this._medications.update(list => list.filter(m => m.id !== id));
  }
}
