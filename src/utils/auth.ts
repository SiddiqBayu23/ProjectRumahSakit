import { User } from '../types';

// Demo users - in production this would come from a database
const DEMO_USERS: User[] = [
  {
    id: '1',
    username: 'admin',
    password: 'admin123',
    role: 'admin',
    name: 'Administrator',
    email: 'admin@hospital.com'
  },
  {
    id: '2',
    username: 'doctor1',
    password: 'doctor123',
    role: 'doctor',
    name: 'Dr. Sarah Wilson',
    email: 'sarah.wilson@hospital.com'
  },
  {
    id: '3',
    username: 'admin1',
    password: 'admin123',
    role: 'administration',
    name: 'John Administrator',
    email: 'john.admin@hospital.com'
  },
  {
    id: '4',
    username: 'pharma1',
    password: 'pharma123',
    role: 'pharmacy',
    name: 'Lisa Pharmacist',
    email: 'lisa.pharma@hospital.com'
  }
];

export const authenticateUser = (username: string, password: string): User | null => {
  const user = DEMO_USERS.find(u => u.username === username && u.password === password);
  return user || null;
};

export const getCurrentUser = (): User | null => {
  const userData = localStorage.getItem('currentUser');
  return userData ? JSON.parse(userData) : null;
};

export const setCurrentUser = (user: User): void => {
  localStorage.setItem('currentUser', JSON.stringify(user));
};

export const logout = (): void => {
  localStorage.removeItem('currentUser');
};