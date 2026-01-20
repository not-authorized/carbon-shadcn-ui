import React from 'react';
import { Home } from 'lucide-react';
import { AppSidebarProps } from '../../types';

export function AppSidebar({
  categories,
  componentsData,
  categoryIcons,
  selectedComponent,
  onComponentSelect,
  onHomeClick,
  showHome,
}: AppSidebarProps) {
  return (
    <aside className="w-64 bg-layer-01 border-r border-ui-03 overflow-y-auto shrink-0">
      <nav className="p-[var(--spacing-04)]">
        <button
          onClick={onHomeClick}
          className={`w-full flex items-center gap-[var(--spacing-03)] px-[var(--spacing-04)] py-[var(--spacing-03)] mb-[var(--spacing-04)] transition-colors ${
            showHome
              ? 'bg-interactive-01 text-text-04'
              : 'text-text-01 hover:bg-hover-ui'
          }`}
        >
          <Home className="w-5 h-5" />
          <span className="font-medium">Overview</span>
        </button>

        <div className="space-y-[var(--spacing-06)]">
          {categories.map((category) => (
            <div key={category.id} className="mb-[var(--spacing-05)]">
              <div className="flex items-center gap-[var(--spacing-02)] px-[var(--spacing-04)] py-[var(--spacing-02)] mb-[var(--spacing-02)]">
                {categoryIcons[category.id]}
                <h3 className="text-text-01 font-semibold text-sm">{category.name}</h3>
              </div>
              <ul className="space-y-[var(--spacing-01)]">
                {componentsData
                  .filter((comp) => comp.category === category.id)
                  .map((component) => (
                    <li key={component.id}>
                      <button
                        onClick={() => onComponentSelect(component.id)}
                        className={`w-full text-left px-[var(--spacing-04)] py-[var(--spacing-02)] transition-colors ${
                          selectedComponent === component.id
                            ? 'bg-layer-accent-01 text-text-01 border-l-4 border-interactive-01 font-medium'
                            : 'text-text-02 hover:bg-hover-ui hover:text-text-01'
                        }`}
                      >
                        {component.name}
                      </button>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </nav>
    </aside>
  );
}
