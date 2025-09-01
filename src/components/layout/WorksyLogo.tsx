import React from 'react';

export default function WorksyLogo({ collapsed = false }: { collapsed?: boolean }) {
  return (
    <div className="flex items-center space-x-3">
      {/* Logo Icon */}
      <div className="relative">
        <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
          <div className="w-6 h-6 bg-white rounded-md flex items-center justify-center">
            <span className="font-bold text-emerald-600 text-sm">W</span>
          </div>
        </div>
        <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full border-2 border-gray-900"></div>
      </div>
      
      {/* Logo Text */}
      {!collapsed && (
        <div className="flex flex-col">
          <span className="text-xl font-bold text-emerald-400 leading-none">worksy</span>
          <span className="text-xs text-gray-400 uppercase tracking-wider leading-none">Payroll</span>
        </div>
      )}
    </div>
  );
}
