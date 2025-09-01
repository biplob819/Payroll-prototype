import React from 'react';
import Sidebar from '@/components/layout/Sidebar';
import Header from '@/components/layout/Header';
import SingleMetricsCard from '@/components/dashboard/SingleMetricsCard';
import BenefitsSection from '@/components/dashboard/BenefitsSection';
import EmployeeSummary from '@/components/dashboard/EmployeeSummary';
import TodoSection from '@/components/dashboard/TodoSection';
import PayrollChart from '@/components/dashboard/PayrollChart';

export default function Dashboard() {
  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar />
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <Header />
        
        {/* Main Dashboard Content */}
        <main className="flex-1 overflow-y-auto bg-gray-50">
          <div className="p-6 max-w-7xl mx-auto">
            {/* Welcome Section */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Welcome ! Biplob Chakraborty
              </h1>
              <div className="flex items-center space-x-3">
                <p className="text-gray-600">
                  Payroll for 01 Jan 2019 to 31 June 2025
                </p>
                <span className="bg-orange-100 text-orange-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                  Pending
                </span>
              </div>
            </div>

            {/* Single Metrics Card */}
            <div className="mb-8">
              <SingleMetricsCard />
            </div>

            {/* To-do's Section - First Row */}
            <div className="mb-8">
              <TodoSection />
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              {/* Left Column - Benefits Section */}
              <div className="lg:col-span-3">
                <BenefitsSection />
              </div>

              {/* Right Column - Employee Summary */}
              <div className="lg:col-span-1">
                <EmployeeSummary />
              </div>
            </div>

            {/* Chart Section - Full Width */}
            <div className="mt-8">
              <PayrollChart />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}