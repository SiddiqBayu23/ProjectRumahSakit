import React, { useState, useEffect } from 'react';
import { Calendar, Clock, Users, Plus } from 'lucide-react';
import { Schedule, User } from '../../types';
import { getSchedules, saveSchedules, getDoctors } from '../../utils/storage';

interface DoctorDashboardProps {
  user: User;
}

const DoctorDashboard: React.FC<DoctorDashboardProps> = ({ user }) => {
  const [schedules, setSchedules] = useState<Schedule[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newSchedule, setNewSchedule] = useState({
    date: '',
    startTime: '',
    endTime: '',
    status: 'available' as const
  });

  useEffect(() => {
    const allSchedules = getSchedules();
    const doctorSchedules = allSchedules.filter(s => s.doctorId === user.id);
    setSchedules(doctorSchedules);
  }, [user.id]);

  const handleAddSchedule = (e: React.FormEvent) => {
    e.preventDefault();
    
    const schedule: Schedule = {
      id: Date.now().toString(),
      doctorId: user.id,
      doctorName: user.name,
      ...newSchedule
    };

    const allSchedules = getSchedules();
    const updatedSchedules = [...allSchedules, schedule];
    saveSchedules(updatedSchedules);
    setSchedules([...schedules, schedule]);
    
    setNewSchedule({
      date: '',
      startTime: '',
      endTime: '',
      status: 'available'
    });
    setShowAddModal(false);
  };

  const handleDeleteSchedule = (id: string) => {
    const allSchedules = getSchedules();
    const updatedSchedules = allSchedules.filter(s => s.id !== id);
    saveSchedules(updatedSchedules);
    setSchedules(schedules.filter(s => s.id !== id));
  };

  const todaySchedules = schedules.filter(s => 
    new Date(s.date).toDateString() === new Date().toDateString()
  );

  const upcomingSchedules = schedules.filter(s => 
    new Date(s.date) > new Date()
  ).slice(0, 5);

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Doctor Dashboard</h1>
        <p className="text-gray-600">Manage your schedules and view your appointments.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-blue-500 p-3 rounded-lg">
              <Calendar className="w-6 h-6 text-white" />
            </div>
          </div>
          <p className="text-2xl font-bold text-gray-900 mb-1">{todaySchedules.length}</p>
          <p className="text-sm font-medium text-gray-600">Today's Schedules</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-green-500 p-3 rounded-lg">
              <Clock className="w-6 h-6 text-white" />
            </div>
          </div>
          <p className="text-2xl font-bold text-gray-900 mb-1">{schedules.length}</p>
          <p className="text-sm font-medium text-gray-600">Total Schedules</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-purple-500 p-3 rounded-lg">
              <Users className="w-6 h-6 text-white" />
            </div>
          </div>
          <p className="text-2xl font-bold text-gray-900 mb-1">
            {schedules.filter(s => s.status === 'available').length}
          </p>
          <p className="text-sm font-medium text-gray-600">Available Slots</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">My Schedules</h3>
            <button
              onClick={() => setShowAddModal(true)}
              className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors flex items-center space-x-2"
            >
              <Plus className="w-4 h-4" />
              <span>Add Schedule</span>
            </button>
          </div>

          <div className="space-y-3 max-h-96 overflow-y-auto">
            {schedules.map((schedule) => (
              <div key={schedule.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <p className="font-medium text-gray-900">{schedule.date}</p>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    schedule.status === 'available' 
                      ? 'bg-green-100 text-green-800'
                      : schedule.status === 'busy'
                      ? 'bg-red-100 text-red-800'
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    {schedule.status}
                  </span>
                </div>
                <p className="text-sm text-gray-600">
                  {schedule.startTime} - {schedule.endTime}
                </p>
                <button
                  onClick={() => handleDeleteSchedule(schedule.id)}
                  className="mt-2 text-red-600 text-sm hover:text-red-800 transition-colors"
                >
                  Delete
                </button>
              </div>
            ))}
            {schedules.length === 0 && (
              <p className="text-gray-500 text-center py-8">No schedules found. Add your first schedule!</p>
            )}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Today's Schedule</h3>
          <div className="space-y-3">
            {todaySchedules.map((schedule) => (
              <div key={schedule.id} className="flex items-center justify-between py-3 border-b border-gray-100">
                <div>
                  <p className="font-medium text-gray-900">
                    {schedule.startTime} - {schedule.endTime}
                  </p>
                  <p className="text-sm text-gray-500 capitalize">{schedule.status}</p>
                </div>
              </div>
            ))}
            {todaySchedules.length === 0 && (
              <p className="text-gray-500 text-center py-8">No schedules for today.</p>
            )}
          </div>
        </div>
      </div>

      {/* Add Schedule Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Add New Schedule</h2>
            <form onSubmit={handleAddSchedule}>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
                <input
                  type="date"
                  value={newSchedule.date}
                  onChange={(e) => setNewSchedule({...newSchedule, date: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Start Time</label>
                  <input
                    type="time"
                    value={newSchedule.startTime}
                    onChange={(e) => setNewSchedule({...newSchedule, startTime: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">End Time</label>
                  <input
                    type="time"
                    value={newSchedule.endTime}
                    onChange={(e) => setNewSchedule({...newSchedule, endTime: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                    required
                  />
                </div>
              </div>
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                <select
                  value={newSchedule.status}
                  onChange={(e) => setNewSchedule({...newSchedule, status: e.target.value as any})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="available">Available</option>
                  <option value="busy">Busy</option>
                  <option value="off">Off</option>
                </select>
              </div>
              <div className="flex space-x-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 border border-gray-300 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors"
                >
                  Add Schedule
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default DoctorDashboard;