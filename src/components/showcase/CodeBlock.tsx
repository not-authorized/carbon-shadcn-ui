import React, { useState } from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { Copy, Check } from 'lucide-react';
import { cn } from '../ui/utils';

export interface CodeBlockProps {
  code: string;
  language?: string;
  className?: string;
  showLineNumbers?: boolean;
}

export const CodeBlock: React.FC<CodeBlockProps> = ({ 
  code, 
  language = 'tsx',
  className,
  showLineNumbers = true 
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={cn("relative group", className)}>
      <button
        onClick={handleCopy}
        className={cn(
          "absolute top-[var(--spacing-03)] right-[var(--spacing-03)] z-10",
          "p-[var(--spacing-02)] bg-ui-02 text-text-01",
          "hover:bg-hover-ui transition-colors",
          "focus:outline-none focus:ring-2 focus:ring-focus",
          "opacity-0 group-hover:opacity-100"
        )}
        aria-label="Copy code"
      >
        {copied ? (
          <Check className="w-4 h-4 text-support-success" />
        ) : (
          <Copy className="w-4 h-4" />
        )}
      </button>
      
      <SyntaxHighlighter
        language={language}
        style={vscDarkPlus}
        showLineNumbers={showLineNumbers}
        customStyle={{
          margin: 0,
          borderRadius: 0,
          fontSize: '0.875rem',
          backgroundColor: 'var(--layer-02)',
        }}
        codeTagProps={{
          style: {
            fontFamily: 'IBM Plex Mono, Menlo, Monaco, Consolas, monospace',
          }
        }}
      >
        {code}
      </SyntaxHighlighter>
    </div>
  );
};
