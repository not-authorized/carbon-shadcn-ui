import React from 'react';
import { Moon, Sun, Menu, X } from 'lucide-react';

import { AppHeaderProps } from '../../types';

export function AppHeader({
  sidebarOpen,
  setSidebarOpen,
  darkMode,
  setDarkMode,
}: AppHeaderProps) {
  return (
    <header className="h-12 bg-[#161616] text-[#ffffff] flex items-center justify-between px-[var(--spacing-05)] border-b border-[#393939] shrink-0">
      <div className="flex items-center gap-[var(--spacing-04)]">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-[var(--spacing-02)] hover:bg-white/10 transition-colors"
          aria-label="Toggle sidebar"
        >
          {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
        <h1 className="font-semibold">Carbon Component Library</h1>
      </div>
      <button
        onClick={() => setDarkMode(!darkMode)}
        className="p-[var(--spacing-02)] hover:bg-white/10 transition-colors rounded"
        aria-label="Toggle theme"
      >
        {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
      </button>
    </header>
  );
};
