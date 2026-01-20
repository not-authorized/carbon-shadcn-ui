import React from 'react';
import { AppHomeContentProps } from '../../types';

export function AppHomeContent({
  categories,
  componentsData,
  categoryIcons,
}: AppHomeContentProps) {
  return (
    <div className="space-y-[var(--spacing-09)]">
      <div className="mb-[var(--spacing-09)]">
        <h1 className="text-text-01 mb-[var(--spacing-04)] text-5xl font-light">
          Carbon Component Library
        </h1>
        <p className="text-text-02 max-w-3xl text-lg">
          A comprehensive collection of React components following the Carbon Design System principles.
          Built with TypeScript, Tailwind CSS, and designed for modern web applications.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-[var(--spacing-05)] mb-[var(--spacing-09)]">
        {categories.map((category) => (
          <div
            key={category.id}
            className="bg-layer-01 border-l-4 border-interactive-01 p-[var(--spacing-05)] hover:bg-hover-ui transition-colors group"
          >
            <div className="flex items-center gap-[var(--spacing-03)] mb-[var(--spacing-03)]">
              <div className="text-interactive-01">
                {categoryIcons[category.id]}
              </div>
              <h3 className="text-text-01 font-semibold">{category.name}</h3>
            </div>
            <p className="text-text-02 mb-[var(--spacing-04)]">{category.description}</p>
            <p className="text-text-03 text-sm">
              {componentsData.filter((c) => c.category === category.id).length} components
            </p>
          </div>
        ))}
      </div>

      <div className="bg-layer-02 p-[var(--spacing-07)] border border-ui-03">
        <h2 className="text-text-01 mb-[var(--spacing-05)] text-2xl">Framework & Principles</h2>
        <div className="grid md:grid-cols-3 gap-[var(--spacing-06)]">
          <div>
            <h4 className="text-text-01 font-semibold mb-2">Design Tokens</h4>
            <p className="text-text-02 text-sm">Uses Carbon v11 tokens for color, spacing, and typography to ensure consistency across the library.</p>
          </div>
          <div>
            <h4 className="text-text-01 font-semibold mb-2">Accessibility</h4>
            <p className="text-text-02 text-sm">Built on top of Radix UI primitives to provide keyboard navigation and screen reader support out of the box.</p>
          </div>
          <div>
            <h4 className="text-text-01 font-semibold mb-2">Dark Mode</h4>
            <p className="text-text-02 text-sm">First-class dark mode support using CSS variables and theme providers for seamless switching.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
