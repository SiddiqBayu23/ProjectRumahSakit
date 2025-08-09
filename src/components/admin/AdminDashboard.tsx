import React from 'react';
import { Users, Calendar, Pill, TrendingUp } from 'lucide-react';
import { getPatients, getDoctors, getMedicines, getTransactions } from '../../utils/storage';

const AdminDashboard: React.FC = () => {
  const patients = getPatients();
  const doctors = getDoctors();
  const medicines = getMedicines();
  const transactions = getTransactions();

  const stats = [
    {
      title: 'Total Patients',
      value: patients.length.toString(),
      icon: Users,
      color: 'bg-blue-500',
      change: '+12% from last month'
    },
    {
      title: 'Total Doctors',
      value: doctors.length.toString(),
      icon: Calendar,
      color: 'bg-green-500',
      change: '+2 new doctors'
    },
    {
      title: 'Medicines in Stock',
      value: medicines.length.toString(),
      icon: Pill,
      color: 'bg-purple-500',
      change: `${medicines.reduce((sum, med) => sum + med.stock, 0)} total units`
    },
    {
      title: 'Transactions Today',
      value: transactions.filter(t => 
        new Date(t.date).toDateString() === new Date().toDateString()
      ).length.toString(),
      icon: TrendingUp,
      color: 'bg-orange-500',
      change: '+8% from yesterday'
    }
  ];

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="text-gray-600">Welcome back! Here's what's happening at your hospital today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg ${stat.color}`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</p>
                <p className="text-sm font-medium text-gray-600 mb-2">{stat.title}</p>
                <p className="text-xs text-gray-500">{stat.change}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Patients</h3>
          <div className="space-y-3">
            {patients.slice(0, 5).map((patient) => (
              <div key={patient.id} className="flex items-center justify-between py-2 border-b border-gray-100">
                <div>
                  <p className="font-medium text-gray-900">{patient.name}</p>
                  <p className="text-sm text-gray-500">Age: {patient.age} | {patient.bloodType}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-500">Last visit</p>
                  <p className="text-sm font-medium">{patient.lastVisit || 'N/A'}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Low Stock Medicines</h3>
          <div className="space-y-3">
            {medicines
              .filter(med => med.stock < 100)
              .slice(0, 5)
              .map((medicine) => (
              <div key={medicine.id} className="flex items-center justify-between py-2 border-b border-gray-100">
                <div>
                  <p className="font-medium text-gray-900">{medicine.name}</p>
                  <p className="text-sm text-gray-500">{medicine.category}</p>
                </div>
                <div className="text-right">
                  <p className={`text-sm font-medium ${
                    medicine.stock < 50 ? 'text-red-600' : 'text-orange-600'
                  }`}>
                    {medicine.stock} units
                  </p>
                  <p className="text-xs text-gray-500">In stock</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;