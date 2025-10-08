import * as React from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
} from "../ui/sidebar";
import { cn } from "../ui/utils";

export interface CarbonSidebarProps extends React.ComponentProps<typeof Sidebar> {}

export const CarbonSidebar: React.FC<CarbonSidebarProps> = ({
  className,
  ...props
}) => {
  return (
    <Sidebar
      className={cn("bg-sidebar border-sidebar-border", className)}
      {...props}
    />
  );
};

export const CarbonSidebarProvider = SidebarProvider;
export const CarbonSidebarInset = SidebarInset;
export const CarbonSidebarTrigger = SidebarTrigger;
export const CarbonSidebarRail = SidebarRail;

export const CarbonSidebarHeader = React.forwardRef<
  React.ElementRef<typeof SidebarHeader>,
  React.ComponentPropsWithoutRef<typeof SidebarHeader>
>(({ className, ...props }, ref) => (
  <SidebarHeader
    ref={ref}
    className={cn("border-b border-sidebar-border", className)}
    {...props}
  />
));

CarbonSidebarHeader.displayName = "CarbonSidebarHeader";

export const CarbonSidebarContent = React.forwardRef<
  React.ElementRef<typeof SidebarContent>,
  React.ComponentPropsWithoutRef<typeof SidebarContent>
>(({ className, ...props }, ref) => (
  <SidebarContent ref={ref} className={className} {...props} />
));

CarbonSidebarContent.displayName = "CarbonSidebarContent";

export const CarbonSidebarFooter = React.forwardRef<
  React.ElementRef<typeof SidebarFooter>,
  React.ComponentPropsWithoutRef<typeof SidebarFooter>
>(({ className, ...props }, ref) => (
  <SidebarFooter
    ref={ref}
    className={cn("border-t border-sidebar-border", className)}
    {...props}
  />
));

CarbonSidebarFooter.displayName = "CarbonSidebarFooter";

export const CarbonSidebarGroup = SidebarGroup;
export const CarbonSidebarGroupLabel = React.forwardRef<
  React.ElementRef<typeof SidebarGroupLabel>,
  React.ComponentPropsWithoutRef<typeof SidebarGroupLabel>
>(({ className, ...props }, ref) => (
  <SidebarGroupLabel
    ref={ref}
    className={cn("text-text-02", className)}
    {...props}
  />
));

CarbonSidebarGroupLabel.displayName = "CarbonSidebarGroupLabel";

export const CarbonSidebarGroupAction = SidebarGroupAction;
export const CarbonSidebarGroupContent = SidebarGroupContent;

export const CarbonSidebarMenu = SidebarMenu;
export const CarbonSidebarMenuItem = SidebarMenuItem;
export const CarbonSidebarMenuButton = React.forwardRef<
  React.ElementRef<typeof SidebarMenuButton>,
  React.ComponentPropsWithoutRef<typeof SidebarMenuButton>
>(({ className, ...props }, ref) => (
  <SidebarMenuButton
    ref={ref}
    className={cn(
      "text-sidebar-foreground hover:bg-hover-ui hover:text-sidebar-foreground",
      "data-[active=true]:bg-sidebar-accent data-[active=true]:text-sidebar-accent-foreground",
      "focus:outline-none focus:ring-2 focus:ring-sidebar-ring",
      className
    )}
    {...props}
  />
));

CarbonSidebarMenuButton.displayName = "CarbonSidebarMenuButton";

export const CarbonSidebarMenuAction = SidebarMenuAction;
export const CarbonSidebarMenuSub = SidebarMenuSub;
export const CarbonSidebarMenuSubItem = SidebarMenuSubItem;
export const CarbonSidebarMenuSubButton = React.forwardRef<
  React.ElementRef<typeof SidebarMenuSubButton>,
  React.ComponentPropsWithoutRef<typeof SidebarMenuSubButton>
>(({ className, ...props }, ref) => (
  <SidebarMenuSubButton
    ref={ref}
    className={cn(
      "text-sidebar-foreground hover:bg-hover-ui hover:text-sidebar-foreground",
      className
    )}
    {...props}
  />
));

CarbonSidebarMenuSubButton.displayName = "CarbonSidebarMenuSubButton";

export const CarbonSidebarSeparator = React.forwardRef<
  React.ElementRef<typeof SidebarSeparator>,
  React.ComponentPropsWithoutRef<typeof SidebarSeparator>
>(({ className, ...props }, ref) => (
  <SidebarSeparator
    ref={ref}
    className={cn("bg-sidebar-border", className)}
    {...props}
  />
));

CarbonSidebarSeparator.displayName = "CarbonSidebarSeparator";
