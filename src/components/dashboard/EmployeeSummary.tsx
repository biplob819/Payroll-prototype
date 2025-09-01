import React from 'react';
import { Users, TrendingUp } from 'lucide-react';

export default function EmployeeSummary() {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-900">Employee Summary</h2>
        <div className="w-10 h-10 bg-emerald-50 rounded-lg flex items-center justify-center">
          <Users className="w-5 h-5 text-emerald-600" />
        </div>
      </div>
      
      <div className="text-center">
        <div className="mb-4">
          <span className="text-6xl font-bold text-emerald-500">120</span>
        </div>
        <p className="text-gray-600 mb-2">Active Employees</p>
        <div className="flex items-center justify-center space-x-1 mb-4">
          <TrendingUp className="w-4 h-4 text-emerald-500" />
          <span className="text-sm text-emerald-600 font-medium">+5% from last month</span>
        </div>
        <button className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer hover:shadow-md w-full">
          View Employees
        </button>
      </div>
    </div>
  );
}
