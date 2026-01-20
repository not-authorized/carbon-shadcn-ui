import React from 'react';
import { AppComponentDetailProps } from '../../types';
import { ComponentPreview } from '../showcase/ComponentPreview';
import { PropsTable } from '../showcase/PropsTable';

export function AppComponentDetail({
  componentData,
  componentExamples,
}: AppComponentDetailProps) {
  return (
    <div>
      {/* Component Header */}
      <div className="mb-[var(--spacing-07)]">
        <h1 className="text-text-01 mb-[var(--spacing-03)]">
          {componentData.name}
        </h1>
        <p className="text-text-02 text-lg max-w-3xl">
          {componentData.description}
        </p>
      </div>

      {/* Component Preview */}
      <div className="mb-[var(--spacing-07)]">
        <h3 className="text-text-01 mb-[var(--spacing-04)]">Examples</h3>
        <ComponentPreview variations={componentExamples[componentData.id] || []} />
      </div>

      {/* Props Documentation */}
      {componentData.props.length > 0 && (
        <PropsTable props={componentData.props} />
      )}

      {/* Usage Guidelines */}
      <div className="mt-[var(--spacing-07)]">
        <h4 className="mb-[var(--spacing-04)] text-text-01">Usage</h4>
        <div className="bg-layer-01 border-l-4 border-ui-03 p-[var(--spacing-05)]">
          <p className="text-text-02 whitespace-pre-line">{componentData.usage}</p>
        </div>
      </div>

      {/* Best Practices */}
      {componentData.bestPractices.length > 0 && (
        <div className="mt-[var(--spacing-07)]">
          <h4 className="mb-[var(--spacing-04)] text-text-01">Best Practices</h4>
          <div className="bg-layer-01 border-l-4 border-support-success p-[var(--spacing-05)]">
            <ul className="space-y-[var(--spacing-03)] text-text-02">
              {componentData.bestPractices.map((practice, index) => (
                <li key={index} className="flex gap-[var(--spacing-03)]">
                  <span className="text-support-success mt-1">✓</span>
                  <span>{practice}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};
