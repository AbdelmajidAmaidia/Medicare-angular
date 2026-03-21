export type MedicationCategory = 'ANALGESIC' | 'ANTIBIOTIC' | 'ANTIHISTAMINE' | 'CARDIOVASCULAR' | 'DIABETES' | 'OTHER';

export interface Medication {
  id: string;
  name: string;
  category: MedicationCategory;
  stockQuantity: number;
  unitPrice: number;
  supplier: string;
}

export interface Prescription {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  issuedAt: string;
  lines: PrescriptionLine[];
}

export interface PrescriptionLine {
  medicationId: string;
  medicationName: string;
  dosage: string;
  quantity: number;
}
