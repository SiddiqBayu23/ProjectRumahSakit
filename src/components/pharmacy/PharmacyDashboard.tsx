import React, { useState, useEffect } from 'react';
import { Pill, TrendingUp, TrendingDown, Plus, Search, Edit, Trash2 } from 'lucide-react';
import { Medicine, Transaction } from '../../types';
import { getMedicines, saveMedicines, getTransactions, saveTransactions } from '../../utils/storage';

const PharmacyDashboard: React.FC = () => {
  const [medicines, setMedicines] = useState<Medicine[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddMedicineModal, setShowAddMedicineModal] = useState(false);
  const [showTransactionModal, setShowTransactionModal] = useState(false);
  const [editingMedicine, setEditingMedicine] = useState<Medicine | null>(null);
  const [newMedicine, setNewMedicine] = useState({
    name: '',
    category: '',
    stock: '',
    price: '',
    expiryDate: '',
    supplier: ''
  });
  const [newTransaction, setNewTransaction] = useState({
    medicineId: '',
    type: 'in' as const,
    quantity: '',
    notes: ''
  });

  useEffect(() => {
    setMedicines(getMedicines());
    setTransactions(getTransactions());
  }, []);

  const filteredMedicines = medicines.filter(medicine =>
    medicine.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    medicine.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddMedicine = (e: React.FormEvent) => {
    e.preventDefault();
    
    const medicine: Medicine = {
      id: Date.now().toString(),
      ...newMedicine,
      stock: parseInt(newMedicine.stock),
      price: parseFloat(newMedicine.price)
    };

    const updatedMedicines = [...medicines, medicine];
    setMedicines(updatedMedicines);
    saveMedicines(updatedMedicines);
    
    setNewMedicine({
      name: '',
      category: '',
      stock: '',
      price: '',
      expiryDate: '',
      supplier: ''
    });
    setShowAddMedicineModal(false);
  };

  const handleEditMedicine = (medicine: Medicine) => {
    setEditingMedicine(medicine);
    setNewMedicine({
      name: medicine.name,
      category: medicine.category,
      stock: medicine.stock.toString(),
      price: medicine.price.toString(),
      expiryDate: medicine.expiryDate,
      supplier: medicine.supplier
    });
    setShowAddMedicineModal(true);
  };

  const handleUpdateMedicine = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!editingMedicine) return;

    const updatedMedicine: Medicine = {
      ...editingMedicine,
      ...newMedicine,
      stock: parseInt(newMedicine.stock),
      price: parseFloat(newMedicine.price)
    };

    const updatedMedicines = medicines.map(m => 
      m.id === editingMedicine.id ? updatedMedicine : m
    );
    
    setMedicines(updatedMedicines);
    saveMedicines(updatedMedicines);
    
    setEditingMedicine(null);
    setNewMedicine({
      name: '',
      category: '',
      stock: '',
      price: '',
      expiryDate: '',
      supplier: ''
    });
    setShowAddMedicineModal(false);
  };

  const handleDeleteMedicine = (id: string) => {
    if (confirm('Are you sure you want to delete this medicine?')) {
      const updatedMedicines = medicines.filter(m => m.id !== id);
      setMedicines(updatedMedicines);
      saveMedicines(updatedMedicines);
    }
  };

  const handleAddTransaction = (e: React.FormEvent) => {
    e.preventDefault();
    
    const medicine = medicines.find(m => m.id === newTransaction.medicineId);
    if (!medicine) return;

    const transaction: Transaction = {
      id: Date.now().toString(),
      medicineId: newTransaction.medicineId,
      medicineName: medicine.name,
      type: newTransaction.type,
      quantity: parseInt(newTransaction.quantity),
      date: new Date().toISOString().split('T')[0],
      notes: newTransaction.notes
    };

    // Update medicine stock
    const stockChange = newTransaction.type === 'in' 
      ? parseInt(newTransaction.quantity) 
      : -parseInt(newTransaction.quantity);
    
    const updatedMedicines = medicines.map(m => 
      m.id === newTransaction.medicineId 
        ? { ...m, stock: m.stock + stockChange }
        : m
    );
    
    const updatedTransactions = [...transactions, transaction];

    setMedicines(updatedMedicines);
    setTransactions(updatedTransactions);
    saveMedicines(updatedMedicines);
    saveTransactions(updatedTransactions);
    
    setNewTransaction({
      medicineId: '',
      type: 'in',
      quantity: '',
      notes: ''
    });
    setShowTransactionModal(false);
  };

  const totalValue = medicines.reduce((sum, med) => sum + (med.stock * med.price), 0);
  const lowStockCount = medicines.filter(med => med.stock < 50).length;
  const todayTransactions = transactions.filter(t => 
    new Date(t.date).toDateString() === new Date().toDateString()
  ).length;

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Pharmacy Management</h1>
        <p className="text-gray-600">Manage medicine inventory and track transactions.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-blue-500 p-3 rounded-lg">
              <Pill className="w-6 h-6 text-white" />
            </div>
          </div>
          <p className="text-2xl font-bold text-gray-900 mb-1">{medicines.length}</p>
          <p className="text-sm font-medium text-gray-600">Total Medicines</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-green-500 p-3 rounded-lg">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
          </div>
          <p className="text-2xl font-bold text-gray-900 mb-1">
            Rp {totalValue.toLocaleString('id-ID')}
          </p>
          <p className="text-sm font-medium text-gray-600">Total Inventory Value</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-red-500 p-3 rounded-lg">
              <TrendingDown className="w-6 h-6 text-white" />
            </div>
          </div>
          <p className="text-2xl font-bold text-gray-900 mb-1">{lowStockCount}</p>
          <p className="text-sm font-medium text-gray-600">Low Stock Items</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-purple-500 p-3 rounded-lg">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
          </div>
          <p className="text-2xl font-bold text-gray-900 mb-1">{todayTransactions}</p>
          <p className="text-sm font-medium text-gray-600">Today's Transactions</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Medicines */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Medicine Inventory</h3>
              <div className="flex space-x-2">
                <button
                  onClick={() => setShowTransactionModal(true)}
                  className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors flex items-center space-x-2"
                >
                  <TrendingUp className="w-4 h-4" />
                  <span>Transaction</span>
                </button>
                <button
                  onClick={() => setShowAddMedicineModal(true)}
                  className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors flex items-center space-x-2"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Medicine</span>
                </button>
              </div>
            </div>

            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                placeholder="Search medicines..."
              />
            </div>
          </div>

          <div className="max-h-96 overflow-y-auto">
            <div className="divide-y divide-gray-200">
              {filteredMedicines.map((medicine) => (
                <div key={medicine.id} className="p-4 hover:bg-gray-50">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-gray-900">{medicine.name}</h4>
                        <div className="flex space-x-2">
                          <button
                            onClick={() => handleEditMedicine(medicine)}
                            className="text-blue-600 hover:text-blue-800 transition-colors"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteMedicine(medicine.id)}
                            className="text-red-600 hover:text-red-800 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                      <p className="text-sm text-gray-500 mb-1">{medicine.category}</p>
                      <div className="flex items-center justify-between text-sm">
                        <span className={`font-medium ${
                          medicine.stock < 50 ? 'text-red-600' : 'text-green-600'
                        }`}>
                          Stock: {medicine.stock}
                        </span>
                        <span className="text-gray-600">
                          Rp {medicine.price.toLocaleString('id-ID')}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">
                        Exp: {medicine.expiryDate}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Recent Transactions</h3>
          </div>

          <div className="max-h-96 overflow-y-auto">
            <div className="divide-y divide-gray-200">
              {transactions.slice(0, 10).map((transaction) => (
                <div key={transaction.id} className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-gray-900">{transaction.medicineName}</h4>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      transaction.type === 'in' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {transaction.type === 'in' ? 'IN' : 'OUT'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <span>Quantity: {transaction.quantity}</span>
                    <span>{transaction.date}</span>
                  </div>
                  {transaction.notes && (
                    <p className="text-xs text-gray-500 mt-1">{transaction.notes}</p>
                  )}
                </div>
              ))}
              {transactions.length === 0 && (
                <div className="text-center py-8">
                  <p className="text-gray-500">No transactions yet.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Add/Edit Medicine Modal */}
      {showAddMedicineModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4 max-h-screen overflow-y-auto">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              {editingMedicine ? 'Edit Medicine' : 'Add New Medicine'}
            </h2>
            <form onSubmit={editingMedicine ? handleUpdateMedicine : handleAddMedicine}>
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                  <input
                    type="text"
                    value={newMedicine.name}
                    onChange={(e) => setNewMedicine({...newMedicine, name: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                  <input
                    type="text"
                    value={newMedicine.category}
                    onChange={(e) => setNewMedicine({...newMedicine, category: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Stock</label>
                    <input
                      type="number"
                      value={newMedicine.stock}
                      onChange={(e) => setNewMedicine({...newMedicine, stock: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Price</label>
                    <input
                      type="number"
                      step="0.01"
                      value={newMedicine.price}
                      onChange={(e) => setNewMedicine({...newMedicine, price: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Expiry Date</label>
                  <input
                    type="date"
                    value={newMedicine.expiryDate}
                    onChange={(e) => setNewMedicine({...newMedicine, expiryDate: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Supplier</label>
                  <input
                    type="text"
                    value={newMedicine.supplier}
                    onChange={(e) => setNewMedicine({...newMedicine, supplier: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                    required
                  />
                </div>
              </div>
              <div className="flex space-x-3 mt-6">
                <button
                  type="button"
                  onClick={() => {
                    setShowAddMedicineModal(false);
                    setEditingMedicine(null);
                    setNewMedicine({
                      name: '',
                      category: '',
                      stock: '',
                      price: '',
                      expiryDate: '',
                      supplier: ''
                    });
                  }}
                  className="flex-1 border border-gray-300 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors"
                >
                  {editingMedicine ? 'Update Medicine' : 'Add Medicine'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Transaction Modal */}
      {showTransactionModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Add Transaction</h2>
            <form onSubmit={handleAddTransaction}>
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Medicine</label>
                  <select
                    value={newTransaction.medicineId}
                    onChange={(e) => setNewTransaction({...newTransaction, medicineId: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                    required
                  >
                    <option value="">Select Medicine</option>
                    {medicines.map((medicine) => (
                      <option key={medicine.id} value={medicine.id}>
                        {medicine.name} (Stock: {medicine.stock})
                      </option>
                    ))}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
                    <select
                      value={newTransaction.type}
                      onChange={(e) => setNewTransaction({...newTransaction, type: e.target.value as any})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="in">Stock In</option>
                      <option value="out">Stock Out</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Quantity</label>
                    <input
                      type="number"
                      value={newTransaction.quantity}
                      onChange={(e) => setNewTransaction({...newTransaction, quantity: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                  <textarea
                    value={newTransaction.notes}
                    onChange={(e) => setNewTransaction({...newTransaction, notes: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                    rows={3}
                  />
                </div>
              </div>
              <div className="flex space-x-3 mt-6">
                <button
                  type="button"
                  onClick={() => {
                    setShowTransactionModal(false);
                    setNewTransaction({
                      medicineId: '',
                      type: 'in',
                      quantity: '',
                      notes: ''
                    });
                  }}
                  className="flex-1 border border-gray-300 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors"
                >
                  Add Transaction
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default PharmacyDashboard;