'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Users, 
  Play, 
  CheckSquare, 
  FileText, 
  CreditCard, 
  Folder, 
  BarChart3,
  Settings,
  HelpCircle,
  Sparkles,
  ChevronDown,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { cn } from '@/lib/utils';
import WorksyLogo from './WorksyLogo';

const navigationItems = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard, active: true },
  { name: 'Employees', href: '/employees', icon: Users },
  { name: 'Pay Runs', href: '/pay-runs', icon: Play },
  { name: 'Approvals', href: '/approvals', icon: CheckSquare, hasDropdown: true },
  { name: 'Taxes and Forms', href: '/taxes-forms', icon: FileText, hasDropdown: true },
  { name: 'Loans', href: '/loans', icon: CreditCard },
  { name: 'Documents', href: '/documents', icon: Folder },
  { name: 'Reports', href: '/reports', icon: BarChart3 },
  { name: 'Settings', href: '/settings', icon: Settings },
];

const bottomItems = [
  { name: "What's new", href: '/whats-new', icon: Sparkles },
  { name: 'Help and support', href: '/help', icon: HelpCircle },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div className={cn(
      "bg-gray-900 text-white h-screen flex flex-col hidden lg:flex transition-all duration-300",
      isCollapsed ? "w-20" : "w-64"
    )}>
      {/* Logo */}
      <div className="p-6 border-b border-gray-800">
        <div className="flex items-center justify-between">
          <WorksyLogo collapsed={isCollapsed} />
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-2 rounded-lg hover:bg-gray-800 transition-colors cursor-pointer"
          >
            {isCollapsed ? (
              <ChevronRight className="w-4 h-4" />
            ) : (
              <ChevronLeft className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-1">
        {navigationItems.map((item) => {
          const isActive = pathname === item.href || (item.active && pathname === '/');
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                'flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer group',
                isActive
                  ? 'bg-emerald-600 text-white shadow-lg'
                  : 'text-gray-300 hover:text-white hover:bg-gray-800'
              )}
              title={isCollapsed ? item.name : undefined}
            >
              <div className="flex items-center space-x-3">
                <item.icon className="w-5 h-5 flex-shrink-0" />
                {!isCollapsed && <span>{item.name}</span>}
              </div>
              {item.hasDropdown && !isCollapsed && (
                <ChevronDown className="w-4 h-4 text-gray-400" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Bottom Items */}
      <div className="px-4 py-4 border-t border-gray-800">
        {bottomItems.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className="flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-medium text-gray-300 hover:text-white hover:bg-gray-800 transition-all duration-200 cursor-pointer"
            title={isCollapsed ? item.name : undefined}
          >
            <item.icon className="w-5 h-5 flex-shrink-0" />
            {!isCollapsed && <span>{item.name}</span>}
          </Link>
        ))}
      </div>
    </div>
  );
}
