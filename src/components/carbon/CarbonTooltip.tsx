import React from "react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../ui/tooltip";
import { cn } from "../ui/utils";

export interface CarbonTooltipProps {
  content: React.ReactNode;
  children: React.ReactNode;
  side?: "top" | "right" | "bottom" | "left";
  delayDuration?: number;
  className?: string;
}

export const CarbonTooltip: React.FC<CarbonTooltipProps> = ({
  content,
  children,
  side = "top",
  delayDuration = 200,
  className,
}) => {
  return (
    <TooltipProvider delayDuration={delayDuration}>
      <Tooltip>
        <TooltipTrigger asChild>{children}</TooltipTrigger>
        <TooltipContent
          side={side}
          className={cn(
            "bg-inverse text-text-04 border-none shadow-lg",
            "px-[var(--spacing-03)] py-[var(--spacing-02)]",
            "text-xs max-w-xs",
            className,
          )}
        >
          {content}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};

CarbonTooltip.displayName = "CarbonTooltip";