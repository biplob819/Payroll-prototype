'use client';

import React, { useState } from 'react';
import { Shield, Heart, FileText, ChevronDown } from 'lucide-react';

const benefits = [
  {
    title: 'EPF',
    icon: Shield,
    contributions: '₹12,500',
    coverage: '1,200',
    type: 'contributions',
    color: 'emerald',
  },
  {
    title: 'ESI',
    icon: Heart,
    contributions: '₹8,500',
    coverage: '1,000',
    type: 'contributions',
    color: 'blue',
  },
  {
    title: 'TDS',
    icon: FileText,
    deductions: '₹8,750',
    type: 'deductions',
    color: 'purple',
  },
];

const filterOptions = [
  'Previous Month',
  'Previous Year', 
  'This Year'
];

export default function BenefitsSection() {
  const [selectedFilter, setSelectedFilter] = useState('This Year');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
      <div className="px-6 py-5 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-900">Benefits and Deductions</h2>
          <div className="relative">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center space-x-2 px-4 py-2 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 transition-all duration-200 cursor-pointer"
            >
              <span>{selectedFilter}</span>
              <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
            </button>
            {isDropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                {filterOptions.map((option) => (
                  <button
                    key={option}
                    onClick={() => {
                      setSelectedFilter(option);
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
      </div>
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div key={index} className="text-center group">
              <div className="flex justify-center mb-4">
                <div className={`w-16 h-16 bg-${benefit.color}-50 rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform duration-200`}>
                  <benefit.icon className={`w-8 h-8 text-${benefit.color}-600`} />
                </div>
              </div>
              <h3 className="font-semibold text-gray-900 mb-4 text-lg">{benefit.title}</h3>
              <div className="space-y-3">
                {benefit.type === 'contributions' ? (
                  <>
                    <div className="bg-gray-50 rounded-lg p-3">
                      <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Contributions</p>
                      <p className="font-bold text-gray-900 text-lg">{benefit.contributions}</p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-3">
                      <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Coverage</p>
                      <p className="font-bold text-gray-900 text-lg">{benefit.coverage}</p>
                    </div>
                  </>
                ) : (
                  <div className="bg-gray-50 rounded-lg p-3">
                    <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Deductions</p>
                    <p className="font-bold text-gray-900 text-lg">{benefit.deductions}</p>
                  </div>
                )}
              </div>
              <button className={`mt-4 text-${benefit.color}-600 text-sm font-medium hover:text-${benefit.color}-700 transition-colors cursor-pointer`}>
                View details
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
