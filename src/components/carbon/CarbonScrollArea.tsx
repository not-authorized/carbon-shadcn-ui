import * as React from "react";
import { ScrollArea } from "../ui/scroll-area";
import { cn } from "../ui/utils";

export interface CarbonScrollAreaProps extends React.ComponentProps<typeof ScrollArea> {
  orientation?: "vertical" | "horizontal" | "both";
}

export const CarbonScrollArea: React.FC<CarbonScrollAreaProps> = ({
  className,
  children,
  orientation = "vertical",
  ...props
}) => {
  return (
    <ScrollArea
      className={cn(
        "bg-layer-01 border border-ui-03",
        className
      )}
      orientation={orientation}
      {...props}
    >
      {children}
    </ScrollArea>
  );
};
