import React, { useState } from 'react';
import { Code2, Eye } from 'lucide-react';
import { cn } from '../ui/utils';
import { CodeBlock } from './CodeBlock';
import { CarbonTabs, CarbonTabsList, CarbonTabsTrigger, CarbonTabsContent } from '../carbon/CarbonTabs';

export interface ComponentVariation {
  name: string;
  component: React.ReactNode;
  code: string;
}

export interface ComponentPreviewProps {
  variations: ComponentVariation[];
  className?: string;
}

export const ComponentPreview: React.FC<ComponentPreviewProps> = ({ 
  variations,
  className 
}) => {
  const [viewMode, setViewMode] = useState<'preview' | 'code'>('preview');

  return (
    <div className={cn("bg-layer-01 border border-ui-03", className)}>
      {/* View Mode Toggle */}
      <div className="flex items-center justify-between border-b border-ui-03 px-[var(--spacing-05)] py-[var(--spacing-03)]">
        <div className="flex gap-[var(--spacing-02)]">
          <button
            onClick={() => setViewMode('preview')}
            className={cn(
              "px-[var(--spacing-04)] py-[var(--spacing-02)] flex items-center gap-[var(--spacing-02)]",
              "transition-colors focus:outline-none focus:ring-2 focus:ring-focus",
              viewMode === 'preview' 
                ? "bg-interactive-01 text-text-04" 
                : "bg-transparent text-text-02 hover:bg-hover-ui"
            )}
          >
            <Eye className="w-4 h-4" />
            Preview
          </button>
          <button
            onClick={() => setViewMode('code')}
            className={cn(
              "px-[var(--spacing-04)] py-[var(--spacing-02)] flex items-center gap-[var(--spacing-02)]",
              "transition-colors focus:outline-none focus:ring-2 focus:ring-focus",
              viewMode === 'code' 
                ? "bg-interactive-01 text-text-04" 
                : "bg-transparent text-text-02 hover:bg-hover-ui"
            )}
          >
            <Code2 className="w-4 h-4" />
            Code
          </button>
        </div>
      </div>

      {/* Variations Tabs */}
      {variations.length > 1 ? (
        <CarbonTabs defaultValue={variations[0].name}>
          <CarbonTabsList className="px-[var(--spacing-05)] bg-layer-02">
            {variations.map((variation) => (
              <CarbonTabsTrigger key={variation.name} value={variation.name}>
                {variation.name}
              </CarbonTabsTrigger>
            ))}
          </CarbonTabsList>

          {variations.map((variation) => (
            <CarbonTabsContent key={variation.name} value={variation.name}>
              {viewMode === 'preview' ? (
                <div className="p-[var(--spacing-07)] min-h-[300px] flex items-center justify-center">
                  {variation.component}
                </div>
              ) : (
                <CodeBlock code={variation.code} />
              )}
            </CarbonTabsContent>
          ))}
        </CarbonTabs>
      ) : (
        <>
          {viewMode === 'preview' ? (
            <div className="p-[var(--spacing-07)] min-h-[300px] flex items-center justify-center">
              {variations[0].component}
            </div>
          ) : (
            <CodeBlock code={variations[0].code} />
          )}
        </>
      )}
    </div>
  );
};
