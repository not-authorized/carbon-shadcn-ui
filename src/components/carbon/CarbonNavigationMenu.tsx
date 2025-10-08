import * as React from "react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "../ui/navigation-menu";
import { cn } from "../ui/utils";

export interface CarbonNavigationMenuProps extends React.ComponentProps<typeof NavigationMenu> {}

export const CarbonNavigationMenu: React.FC<CarbonNavigationMenuProps> = ({
  className,
  children,
  ...props
}) => {
  return (
    <NavigationMenu
      className={cn("bg-ui-01", className)}
      {...props}
    >
      {children}
    </NavigationMenu>
  );
};

export const CarbonNavigationMenuList = NavigationMenuList;
export const CarbonNavigationMenuItem = NavigationMenuItem;
export const CarbonNavigationMenuTrigger = React.forwardRef<
  React.ElementRef<typeof NavigationMenuTrigger>,
  React.ComponentPropsWithoutRef<typeof NavigationMenuTrigger>
>(({ className, ...props }, ref) => (
  <NavigationMenuTrigger
    ref={ref}
    className={cn(
      "bg-transparent text-text-01 hover:bg-hover-ui hover:text-text-01",
      "focus:bg-hover-ui focus:text-text-01 focus:outline-none focus:ring-2 focus:ring-focus",
      "data-[active]:bg-layer-accent-01 data-[state=open]:bg-layer-accent-01",
      className
    )}
    {...props}
  />
));

CarbonNavigationMenuTrigger.displayName = "CarbonNavigationMenuTrigger";

export const CarbonNavigationMenuContent = React.forwardRef<
  React.ElementRef<typeof NavigationMenuContent>,
  React.ComponentPropsWithoutRef<typeof NavigationMenuContent>
>(({ className, ...props }, ref) => (
  <NavigationMenuContent
    ref={ref}
    className={cn(
      "bg-layer-01 border border-ui-03 text-text-01",
      className
    )}
    {...props}
  />
));

CarbonNavigationMenuContent.displayName = "CarbonNavigationMenuContent";

export const CarbonNavigationMenuLink = React.forwardRef<
  React.ElementRef<typeof NavigationMenuLink>,
  React.ComponentPropsWithoutRef<typeof NavigationMenuLink>
>(({ className, ...props }, ref) => (
  <NavigationMenuLink
    ref={ref}
    className={cn(
      "block select-none space-y-1 p-3 leading-none no-underline outline-none transition-colors",
      "hover:bg-hover-ui hover:text-text-01 focus:bg-hover-ui focus:text-text-01",
      "focus:outline-none focus:ring-2 focus:ring-focus",
      className
    )}
    {...props}
  />
));

CarbonNavigationMenuLink.displayName = "CarbonNavigationMenuLink";
