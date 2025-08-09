import { Doctor, Schedule, Patient, Medicine, Transaction } from '../types';

// Demo data
const DEMO_DOCTORS: Doctor[] = [
  {
    id: '1',
    name: 'Dr. Sarah Wilson',
    specialization: 'Cardiologist',
    phone: '+62-21-1234567',
    email: 'sarah.wilson@hospital.com'
  },
  {
    id: '2',
    name: 'Dr. Michael Chen',
    specialization: 'Neurologist',
    phone: '+62-21-2345678',
    email: 'michael.chen@hospital.com'
  },
  {
    id: '3',
    name: 'Dr. Emily Rodriguez',
    specialization: 'Pediatrician',
    phone: '+62-21-3456789',
    email: 'emily.rodriguez@hospital.com'
  }
];

const DEMO_PATIENTS: Patient[] = [
  {
    id: '1',
    name: 'Ahmad Supriyanto',
    age: 45,
    gender: 'male',
    phone: '+62-812-3456789',
    address: 'Jl. Sudirman No. 123, Jakarta',
    bloodType: 'O+',
    registrationDate: '2024-01-15',
    lastVisit: '2024-01-20'
  },
  {
    id: '2',
    name: 'Siti Nurhaliza',
    age: 32,
    gender: 'female',
    phone: '+62-813-4567890',
    address: 'Jl. Thamrin No. 456, Jakarta',
    bloodType: 'A+',
    registrationDate: '2024-01-10',
    lastVisit: '2024-01-18'
  }
];

const DEMO_MEDICINES: Medicine[] = [
  {
    id: '1',
    name: 'Paracetamol 500mg',
    category: 'Analgesic',
    stock: 250,
    price: 2500,
    expiryDate: '2025-12-31',
    supplier: 'PT. Kimia Farma'
  },
  {
    id: '2',
    name: 'Amoxicillin 500mg',
    category: 'Antibiotic',
    stock: 180,
    price: 8500,
    expiryDate: '2025-08-15',
    supplier: 'PT. Kalbe Farma'
  },
  {
    id: '3',
    name: 'Omeprazole 20mg',
    category: 'PPI',
    stock: 95,
    price: 12000,
    expiryDate: '2025-06-30',
    supplier: 'PT. Dexa Medica'
  }
];

// Storage functions
export const getDoctors = (): Doctor[] => {
  const stored = localStorage.getItem('doctors');
  return stored ? JSON.parse(stored) : DEMO_DOCTORS;
};

export const saveDoctors = (doctors: Doctor[]): void => {
  localStorage.setItem('doctors', JSON.stringify(doctors));
};

export const getSchedules = (): Schedule[] => {
  const stored = localStorage.getItem('schedules');
  return stored ? JSON.parse(stored) : [];
};

export const saveSchedules = (schedules: Schedule[]): void => {
  localStorage.setItem('schedules', JSON.stringify(schedules));
};

export const getPatients = (): Patient[] => {
  const stored = localStorage.getItem('patients');
  return stored ? JSON.parse(stored) : DEMO_PATIENTS;
};

export const savePatients = (patients: Patient[]): void => {
  localStorage.setItem('patients', JSON.stringify(patients));
};

export const getMedicines = (): Medicine[] => {
  const stored = localStorage.getItem('medicines');
  return stored ? JSON.parse(stored) : DEMO_MEDICINES;
};

export const saveMedicines = (medicines: Medicine[]): void => {
  localStorage.setItem('medicines', JSON.stringify(medicines));
};

export const getTransactions = (): Transaction[] => {
  const stored = localStorage.getItem('transactions');
  return stored ? JSON.parse(stored) : [];
};

export const saveTransactions = (transactions: Transaction[]): void => {
  localStorage.setItem('transactions', JSON.stringify(transactions));
};