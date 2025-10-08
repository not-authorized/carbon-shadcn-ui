import * as React from "react";
import {
  ResizablePanelGroup,
  ResizablePanel,
  ResizableHandle,
} from "../ui/resizable";
import { cn } from "../ui/utils";

export interface CarbonResizablePanelGroupProps
  extends React.ComponentProps<typeof ResizablePanelGroup> {}

export interface CarbonResizablePanelProps
  extends React.ComponentProps<typeof ResizablePanel> {}

export interface CarbonResizableHandleProps
  extends React.ComponentProps<typeof ResizableHandle> {}

export const CarbonResizablePanelGroup: React.FC<CarbonResizablePanelGroupProps> = ({
  className,
  ...props
}) => {
  return (
    <ResizablePanelGroup
      className={cn(
        "bg-layer-01 border border-ui-03",
        className
      )}
      {...props}
    />
  );
};

export const CarbonResizablePanel: React.FC<CarbonResizablePanelProps> = ({
  className,
  ...props
}) => {
  return (
    <ResizablePanel
      className={cn("bg-layer-01", className)}
      {...props}
    />
  );
};

export const CarbonResizableHandle: React.FC<CarbonResizableHandleProps> = ({
  className,
  withHandle = true,
  ...props
}) => {
  return (
    <ResizableHandle
      className={cn("bg-ui-03 hover:bg-interactive-01 transition-colors", className)}
      withHandle={withHandle}
      {...props}
    />
  );
};
