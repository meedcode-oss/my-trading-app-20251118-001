
import React from 'react';
import { Page } from '../types';
import { ChartBarIcon, DocumentTextIcon, PlusCircleIcon, PresentationChartLineIcon } from './ui/icons';

interface SidebarProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
}

const NavItem: React.FC<{
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
  onClick: () => void;
}> = ({ icon, label, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`flex items-center space-x-3 w-full p-3 rounded-lg transition-all duration-200 ${
      isActive
        ? 'bg-cyan-500/20 text-cyan-400'
        : 'text-gray-400 hover:bg-gray-700/50 hover:text-white'
    }`}
  >
    {icon}
    <span className="font-semibold">{label}</span>
  </button>
);

export const Sidebar: React.FC<SidebarProps> = ({ currentPage, setCurrentPage }) => {
  return (
    <aside className="w-64 bg-[#161B22] p-4 flex-shrink-0 border-r border-gray-700/50 hidden md:flex flex-col">
      <div className="text-center py-4 mb-8">
        <h1 className="text-2xl font-bold text-white">
          Trade<span className="text-cyan-400">Pilot</span>
        </h1>
        <p className="text-xs text-gray-500">Smart Execution Assistant</p>
      </div>
      <nav className="flex flex-col space-y-2">
        <NavItem
          icon={<ChartBarIcon className="h-5 w-5" />}
          label="Dashboard"
          isActive={currentPage === Page.Dashboard}
          onClick={() => setCurrentPage(Page.Dashboard)}
        />
        <NavItem
          icon={<PlusCircleIcon className="h-5 w-5" />}
          label="New Trade"
          isActive={currentPage === Page.NewTrade}
          onClick={() => setCurrentPage(Page.NewTrade)}
        />
        <NavItem
          icon={<DocumentTextIcon className="h-5 w-5" />}
          label="Trade Journal"
          isActive={currentPage === Page.Journal}
          onClick={() => setCurrentPage(Page.Journal)}
        />
        <NavItem
          icon={<PresentationChartLineIcon className="h-5 w-5" />}
          label="Analytics"
          isActive={currentPage === Page.Analytics}
          onClick={() => setCurrentPage(Page.Analytics)}
        />
      </nav>
    </aside>
  );
};
