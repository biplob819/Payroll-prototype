'use client';

import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Legend, Tooltip } from 'recharts';

const chartData = [
  {
    month: 'Apr 2019',
    netPay: 746055,
    taxes: 38248,
    benefits: 4000,
    donations: 2000,
    deductions: 3000,
  },
  {
    month: 'May 2019',
    netPay: 756055,
    taxes: 42248,
    benefits: 4200,
    donations: 2100,
    deductions: 3200,
  },
  {
    month: 'Jun 2019',
    netPay: 726055,
    taxes: 35248,
    benefits: 3800,
    donations: 1900,
    deductions: 2900,
  },
  {
    month: 'Jul 2019',
    netPay: 776055,
    taxes: 45248,
    benefits: 4400,
    donations: 2200,
    deductions: 3400,
  },
  {
    month: 'Aug 2019',
    netPay: 746055,
    taxes: 38248,
    benefits: 4000,
    donations: 2000,
    deductions: 3000,
  },
  {
    month: 'Sep 2019',
    netPay: 796055,
    taxes: 48248,
    benefits: 4600,
    donations: 2300,
    deductions: 3600,
  },
  {
    month: 'Oct 2019',
    netPay: 716055,
    taxes: 32248,
    benefits: 3600,
    donations: 1800,
    deductions: 2700,
  },
  {
    month: 'Nov 2019',
    netPay: 786055,
    taxes: 46248,
    benefits: 4500,
    donations: 2250,
    deductions: 3500,
  },
  {
    month: 'Dec 2019',
    netPay: 806055,
    taxes: 50248,
    benefits: 4800,
    donations: 2400,
    deductions: 3800,
  },
  {
    month: 'Jan 2020',
    netPay: 756055,
    taxes: 42248,
    benefits: 4200,
    donations: 2100,
    deductions: 3200,
  },
  {
    month: 'Feb 2020',
    netPay: 766055,
    taxes: 44248,
    benefits: 4300,
    donations: 2150,
    deductions: 3300,
  },
  {
    month: 'Mar 2020',
    netPay: 736055,
    taxes: 36248,
    benefits: 3900,
    donations: 1950,
    deductions: 3000,
  },
];

const totals = {
  netPay: '₹7,46,055.00',
  taxes: '₹38,248.00',
  benefits: '₹4,000',
  donations: '₹2,000',
  deductions: '₹3,000',
};

const periodOptions = [
  'This Year',
  'Previous Year',
  'This Quarter',
  'Previous Quarter'
];

interface TooltipProps {
  active?: boolean;
  payload?: Array<{
    name: string;
    value: number;
    color: string;
  }>;
  label?: string;
}

const CustomTooltip = ({ active, payload, label }: TooltipProps) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-4 border border-gray-200 rounded-lg shadow-lg">
        <p className="font-semibold text-gray-900 mb-2">{label}</p>
        {payload.map((entry, index: number) => (
          <p key={index} className="text-sm" style={{ color: entry.color }}>
            {entry.name}: ₹{entry.value.toLocaleString()}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function PayrollChart() {
  const [selectedPeriod, setSelectedPeriod] = useState('This Year');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-900">Payroll Cost Analysis</h2>
        <div className="relative">
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="flex items-center space-x-2 px-4 py-2 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 transition-all duration-200 cursor-pointer"
          >
            <span>{selectedPeriod}</span>
            <svg className={`w-4 h-4 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          {isDropdownOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
              {periodOptions.map((option) => (
                <button
                  key={option}
                  onClick={() => {
                    setSelectedPeriod(option);
                    setIsDropdownOpen(false);
                  }}
                  className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 first:rounded-t-lg last:rounded-b-lg transition-colors cursor-pointer"
                >
                  {option}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Chart */}
      <div className="h-80 mb-6">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis 
              dataKey="month" 
              tick={{ fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis 
              tick={{ fontSize: 12 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(value) => `${value/1000}K`}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(16, 185, 129, 0.1)' }} />
            <Legend 
              wrapperStyle={{ paddingTop: '20px' }}
              iconType="rect"
            />
            <Bar 
              dataKey="netPay" 
              fill="#10B981" 
              name="Net Pay"
              radius={[2, 2, 0, 0]}
            />
            <Bar 
              dataKey="taxes" 
              fill="#F59E0B" 
              name="Taxes"
              radius={[2, 2, 0, 0]}
            />
            <Bar 
              dataKey="benefits" 
              fill="#3B82F6" 
              name="Benefits"
              radius={[2, 2, 0, 0]}
            />
            <Bar 
              dataKey="donations" 
              fill="#8B5CF6" 
              name="Donations"
              radius={[2, 2, 0, 0]}
            />
            <Bar 
              dataKey="deductions" 
              fill="#EF4444" 
              name="Deductions"
              radius={[2, 2, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 pt-6 border-t border-gray-100">
        <div className="text-center p-3 rounded-lg bg-emerald-50 hover:bg-emerald-100 transition-colors cursor-pointer">
          <div className="flex items-center justify-center space-x-2 mb-2">
            <div className="w-3 h-3 bg-emerald-500 rounded-sm"></div>
            <span className="text-sm text-gray-600 font-medium">Net Pay</span>
          </div>
          <p className="font-bold text-gray-900">{totals.netPay}</p>
        </div>
        <div className="text-center p-3 rounded-lg bg-yellow-50 hover:bg-yellow-100 transition-colors cursor-pointer">
          <div className="flex items-center justify-center space-x-2 mb-2">
            <div className="w-3 h-3 bg-yellow-500 rounded-sm"></div>
            <span className="text-sm text-gray-600 font-medium">Taxes</span>
          </div>
          <p className="font-bold text-gray-900">{totals.taxes}</p>
        </div>
        <div className="text-center p-3 rounded-lg bg-blue-50 hover:bg-blue-100 transition-colors cursor-pointer">
          <div className="flex items-center justify-center space-x-2 mb-2">
            <div className="w-3 h-3 bg-blue-500 rounded-sm"></div>
            <span className="text-sm text-gray-600 font-medium">Benefits</span>
          </div>
          <p className="font-bold text-gray-900">{totals.benefits}</p>
        </div>
        <div className="text-center p-3 rounded-lg bg-purple-50 hover:bg-purple-100 transition-colors cursor-pointer">
          <div className="flex items-center justify-center space-x-2 mb-2">
            <div className="w-3 h-3 bg-purple-500 rounded-sm"></div>
            <span className="text-sm text-gray-600 font-medium">Donations</span>
          </div>
          <p className="font-bold text-gray-900">{totals.donations}</p>
        </div>
        <div className="text-center p-3 rounded-lg bg-red-50 hover:bg-red-100 transition-colors cursor-pointer">
          <div className="flex items-center justify-center space-x-2 mb-2">
            <div className="w-3 h-3 bg-red-500 rounded-sm"></div>
            <span className="text-sm text-gray-600 font-medium">Deductions</span>
          </div>
          <p className="font-bold text-gray-900">{totals.deductions}</p>
        </div>
      </div>
    </div>
  );
}
