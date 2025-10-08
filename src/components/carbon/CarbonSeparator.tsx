import * as React from "react";
import { Separator } from "../ui/separator";
import { cn } from "../ui/utils";

export interface CarbonSeparatorProps
  extends React.ComponentProps<typeof Separator> {
  variant?: "subtle" | "strong";
}

export const CarbonSeparator: React.FC<CarbonSeparatorProps> = ({
  className,
  variant = "subtle",
  orientation = "horizontal",
  ...props
}) => {
  return (
    <Separator
      orientation={orientation}
      className={cn(
        variant === "subtle" ? "bg-ui-03" : "bg-ui-04",
        className
      )}
      {...props}
    />
  );
};
