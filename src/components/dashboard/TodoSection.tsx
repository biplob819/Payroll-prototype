import React from 'react';
import { AlertCircle, Clock } from 'lucide-react';

const todos = [
  {
    title: 'HR Reimbursement claims pending',
    urgent: true,
  },
  {
    title: 'Proof of investments pending to be approved',
    urgent: false,
  },
];

export default function TodoSection() {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-900">To do&apos;s</h2>
        <span className="bg-red-100 text-red-700 text-xs font-medium px-2.5 py-1 rounded-full">
          {todos.length} pending
        </span>
      </div>
      
      <div className="space-y-4">
        {todos.map((todo, index) => (
          <div key={index} className="flex items-center justify-between p-4 rounded-lg border border-gray-100 hover:border-emerald-200 hover:bg-emerald-50/30 transition-all duration-200">
            <div className="flex items-center space-x-3">
              <div className="flex-shrink-0">
                {todo.urgent ? (
                  <AlertCircle className="w-5 h-5 text-red-500" />
                ) : (
                  <Clock className="w-5 h-5 text-blue-500" />
                )}
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">
                  {todo.title}
                </p>
              </div>
            </div>
            <button className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer hover:shadow-md">
              Approve
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
