import React from 'react';
import { IndianRupee, Users, Calendar, Eye } from 'lucide-react';

const metrics = [
  {
    title: 'PAYROLL AMOUNT',
    value: '₹1,25,22,654.00',
    icon: IndianRupee,
    color: 'text-green-600',
  },
  {
    title: 'EMPLOYEES',
    value: '226',
    icon: Users,
    color: 'text-blue-600',
  },
  {
    title: 'PAY DAY',
    value: '31st May 2025',
    icon: Calendar,
    color: 'text-purple-600',
  },
];

export default function MetricsCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {metrics.map((metric, index) => (
        <div key={index} className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <metric.icon className={`w-5 h-5 ${metric.color}`} />
              <span className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                {metric.title}
              </span>
            </div>
          </div>
          <div className="mb-4">
            <span className="text-2xl font-bold text-gray-900">{metric.value}</span>
          </div>
          {index === 0 && (
            <button className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-green-700 transition-colors flex items-center space-x-2">
              <Eye className="w-4 h-4" />
              <span>View Details</span>
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
