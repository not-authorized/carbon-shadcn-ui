import * as React from "react";
import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from "../ui/menubar";
import { cn } from "../ui/utils";

export interface CarbonMenubarProps extends React.ComponentProps<typeof Menubar> {}

export const CarbonMenubar: React.FC<CarbonMenubarProps> = ({
  className,
  ...props
}) => {
  return (
    <Menubar
      className={cn(
        "bg-ui-01 border-ui-03 h-10",
        className
      )}
      {...props}
    />
  );
};

export const CarbonMenubarMenu = MenubarMenu;

export const CarbonMenubarTrigger = React.forwardRef<
  React.ElementRef<typeof MenubarTrigger>,
  React.ComponentPropsWithoutRef<typeof MenubarTrigger>
>(({ className, ...props }, ref) => (
  <MenubarTrigger
    ref={ref}
    className={cn(
      "text-text-01 hover:bg-hover-ui focus:bg-hover-ui",
      "focus:outline-none focus:ring-2 focus:ring-focus",
      "data-[state=open]:bg-layer-accent-01",
      className
    )}
    {...props}
  />
));

CarbonMenubarTrigger.displayName = "CarbonMenubarTrigger";

export const CarbonMenubarContent = React.forwardRef<
  React.ElementRef<typeof MenubarContent>,
  React.ComponentPropsWithoutRef<typeof MenubarContent>
>(({ className, ...props }, ref) => (
  <MenubarContent
    ref={ref}
    className={cn(
      "bg-layer-01 border-ui-03 text-text-01",
      className
    )}
    {...props}
  />
));

CarbonMenubarContent.displayName = "CarbonMenubarContent";

export const CarbonMenubarItem = React.forwardRef<
  React.ElementRef<typeof MenubarItem>,
  React.ComponentPropsWithoutRef<typeof MenubarItem>
>(({ className, ...props }, ref) => (
  <MenubarItem
    ref={ref}
    className={cn(
      "text-text-01 focus:bg-hover-ui focus:text-text-01",
      "focus:outline-none",
      className
    )}
    {...props}
  />
));

CarbonMenubarItem.displayName = "CarbonMenubarItem";

export const CarbonMenubarSeparator = React.forwardRef<
  React.ElementRef<typeof MenubarSeparator>,
  React.ComponentPropsWithoutRef<typeof MenubarSeparator>
>(({ className, ...props }, ref) => (
  <MenubarSeparator
    ref={ref}
    className={cn("bg-ui-03", className)}
    {...props}
  />
));

CarbonMenubarSeparator.displayName = "CarbonMenubarSeparator";

export const CarbonMenubarCheckboxItem = React.forwardRef<
  React.ElementRef<typeof MenubarCheckboxItem>,
  React.ComponentPropsWithoutRef<typeof MenubarCheckboxItem>
>(({ className, ...props }, ref) => (
  <MenubarCheckboxItem
    ref={ref}
    className={cn(
      "text-text-01 focus:bg-hover-ui focus:text-text-01",
      className
    )}
    {...props}
  />
));

CarbonMenubarCheckboxItem.displayName = "CarbonMenubarCheckboxItem";

export const CarbonMenubarRadioGroup = MenubarRadioGroup;

export const CarbonMenubarRadioItem = React.forwardRef<
  React.ElementRef<typeof MenubarRadioItem>,
  React.ComponentPropsWithoutRef<typeof MenubarRadioItem>
>(({ className, ...props }, ref) => (
  <MenubarRadioItem
    ref={ref}
    className={cn(
      "text-text-01 focus:bg-hover-ui focus:text-text-01",
      className
    )}
    {...props}
  />
));

CarbonMenubarRadioItem.displayName = "CarbonMenubarRadioItem";

export const CarbonMenubarSub = MenubarSub;

export const CarbonMenubarSubTrigger = React.forwardRef<
  React.ElementRef<typeof MenubarSubTrigger>,
  React.ComponentPropsWithoutRef<typeof MenubarSubTrigger>
>(({ className, ...props }, ref) => (
  <MenubarSubTrigger
    ref={ref}
    className={cn(
      "text-text-01 focus:bg-hover-ui focus:text-text-01",
      className
    )}
    {...props}
  />
));

CarbonMenubarSubTrigger.displayName = "CarbonMenubarSubTrigger";

export const CarbonMenubarSubContent = React.forwardRef<
  React.ElementRef<typeof MenubarSubContent>,
  React.ComponentPropsWithoutRef<typeof MenubarSubContent>
>(({ className, ...props }, ref) => (
  <MenubarSubContent
    ref={ref}
    className={cn(
      "bg-layer-01 border-ui-03 text-text-01",
      className
    )}
    {...props}
  />
));

CarbonMenubarSubContent.displayName = "CarbonMenubarSubContent";

export const CarbonMenubarShortcut = MenubarShortcut;
