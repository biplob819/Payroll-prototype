import React from 'react';
import { IndianRupee, Users, Calendar, Eye, Info } from 'lucide-react';

export default function SingleMetricsCard() {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-8 relative">
      {/* Main Content Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-6">
        {/* Payroll Amount */}
        <div className="text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start space-x-2 mb-4">
            <div className="w-8 h-8 bg-emerald-50 rounded-lg flex items-center justify-center">
              <IndianRupee className="w-4 h-4 text-emerald-600" />
            </div>
            <span className="text-sm font-medium text-gray-500 uppercase tracking-wide">
              PAYROLL AMOUNT
            </span>
          </div>
          <div className="mb-2">
            <span className="text-3xl font-bold text-gray-900">₹1,25,22,654.00</span>
          </div>
        </div>

        {/* Employees */}
        <div className="text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center">
              <Users className="w-4 h-4 text-blue-600" />
            </div>
            <span className="text-sm font-medium text-gray-500 uppercase tracking-wide">
              EMPLOYEES
            </span>
          </div>
          <div className="mb-2">
            <span className="text-3xl font-bold text-gray-900">226</span>
          </div>
        </div>

        {/* Pay Day */}
        <div className="text-center md:text-right">
          <div className="flex items-center justify-center md:justify-end space-x-2 mb-4">
            <div className="w-8 h-8 bg-purple-50 rounded-lg flex items-center justify-center">
              <Calendar className="w-4 h-4 text-purple-600" />
            </div>
            <span className="text-sm font-medium text-gray-500 uppercase tracking-wide">
              PAY DAY
            </span>
          </div>
          <div className="mb-2">
            <span className="text-3xl font-bold text-gray-900">31st May 2025</span>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
        {/* Info Message */}
        <div className="flex items-center space-x-2 text-gray-600">
          <Info className="w-4 h-4 text-blue-500 flex-shrink-0" />
          <span className="text-sm">Please approve this Payroll on or before 31/05/2025</span>
        </div>

        {/* View Details Button */}
        <button className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 flex items-center space-x-2 cursor-pointer hover:shadow-md">
          <Eye className="w-4 h-4" />
          <span>View Details</span>
        </button>
      </div>
    </div>
  );
}
