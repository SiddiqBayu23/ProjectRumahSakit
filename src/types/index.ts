export interface User {
  id: string;
  username: string;
  password: string;
  role: 'admin' | 'doctor' | 'administration' | 'pharmacy';
  name: string;
  email: string;
}

export interface Doctor {
  id: string;
  name: string;
  specialization: string;
  phone: string;
  email: string;
}

export interface Schedule {
  id: string;
  doctorId: string;
  doctorName: string;
  date: string;
  startTime: string;
  endTime: string;
  status: 'available' | 'busy' | 'off';
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: 'male' | 'female';
  phone: string;
  address: string;
  bloodType: string;
  registrationDate: string;
  lastVisit?: string;
}

export interface Medicine {
  id: string;
  name: string;
  category: string;
  stock: number;
  price: number;
  expiryDate: string;
  supplier: string;
}

export interface Transaction {
  id: string;
  medicineId: string;
  medicineName: string;
  type: 'in' | 'out';
  quantity: number;
  date: string;
  notes: string;
}