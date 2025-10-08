import React, { useState } from 'react';
import { CarbonScrollArea } from '../carbon/CarbonScrollArea';
import {
  CarbonNavigationMenu,
  CarbonNavigationMenuList,
  CarbonNavigationMenuItem,
  CarbonNavigationMenuTrigger,
  CarbonNavigationMenuContent,
  CarbonNavigationMenuLink,
} from '../carbon/CarbonNavigationMenu';
import {
  CarbonMenubar,
  CarbonMenubarMenu,
  CarbonMenubarTrigger,
  CarbonMenubarContent,
  CarbonMenubarItem,
  CarbonMenubarSeparator,
  CarbonMenubarCheckboxItem,
  CarbonMenubarRadioGroup,
  CarbonMenubarRadioItem,
  CarbonMenubarSub,
  CarbonMenubarSubTrigger,
  CarbonMenubarSubContent,
  CarbonMenubarShortcut,
} from '../carbon/CarbonMenubar';
import {
  CarbonSidebarProvider,
  CarbonSidebar,
  CarbonSidebarHeader,
  CarbonSidebarContent,
  CarbonSidebarFooter,
  CarbonSidebarGroup,
  CarbonSidebarGroupLabel,
  CarbonSidebarGroupContent,
  CarbonSidebarMenu,
  CarbonSidebarMenuItem,
  CarbonSidebarMenuButton,
  CarbonSidebarInset,
  CarbonSidebarTrigger,
  CarbonSidebarSeparator,
} from '../carbon/CarbonSidebar';
import { Home, Settings, Users, FileText, HelpCircle, ChevronRight } from 'lucide-react';

// Scroll Area Example Components
const ScrollAreaVertical = () => (
  <CarbonScrollArea className="h-72 w-80 p-4">
    <div className="space-y-2">
      {Array.from({ length: 50 }).map((_, i) => (
        <div key={i} className="text-text-01">
          Item {i + 1}
        </div>
      ))}
    </div>
  </CarbonScrollArea>
);

const ScrollAreaHorizontal = () => (
  <CarbonScrollArea orientation="horizontal" className="w-96 whitespace-nowrap p-4">
    <div className="flex gap-4">
      {Array.from({ length: 20 }).map((_, i) => (
        <div key={i} className="text-text-01 inline-block">
          Item {i + 1}
        </div>
      ))}
    </div>
  </CarbonScrollArea>
);

const ScrollAreaContent = () => {
  const tags = [
    'React', 'TypeScript', 'Tailwind', 'Next.js', 'Node.js',
    'GraphQL', 'MongoDB', 'PostgreSQL', 'Redis', 'Docker',
    'Kubernetes', 'AWS', 'Azure', 'GCP', 'CI/CD'
  ];

  return (
    <CarbonScrollArea className="h-48 w-80 p-4">
      <div className="space-y-3">
        {tags.map((tag) => (
          <div key={tag} className="text-text-01 p-2 bg-layer-02 border-l-2 border-interactive-01">
            {tag}
          </div>
        ))}
      </div>
    </CarbonScrollArea>
  );
};

// Navigation Menu Example Components
const NavigationMenuBasic = () => (
  <CarbonNavigationMenu>
    <CarbonNavigationMenuList>
      <CarbonNavigationMenuItem>
        <CarbonNavigationMenuTrigger>Products</CarbonNavigationMenuTrigger>
        <CarbonNavigationMenuContent>
          <ul className="grid gap-3 p-4 w-[400px]">
            <li>
              <CarbonNavigationMenuLink href="#" className="block">
                <div className="font-medium mb-1">Product A</div>
                <p className="text-sm text-text-02">Description of product A</p>
              </CarbonNavigationMenuLink>
            </li>
            <li>
              <CarbonNavigationMenuLink href="#" className="block">
                <div className="font-medium mb-1">Product B</div>
                <p className="text-sm text-text-02">Description of product B</p>
              </CarbonNavigationMenuLink>
            </li>
          </ul>
        </CarbonNavigationMenuContent>
      </CarbonNavigationMenuItem>
      <CarbonNavigationMenuItem>
        <CarbonNavigationMenuTrigger>Resources</CarbonNavigationMenuTrigger>
        <CarbonNavigationMenuContent>
          <ul className="grid gap-3 p-4 w-[400px]">
            <li>
              <CarbonNavigationMenuLink href="#" className="block">
                <div className="font-medium mb-1">Documentation</div>
                <p className="text-sm text-text-02">Learn how to use our products</p>
              </CarbonNavigationMenuLink>
            </li>
          </ul>
        </CarbonNavigationMenuContent>
      </CarbonNavigationMenuItem>
    </CarbonNavigationMenuList>
  </CarbonNavigationMenu>
);

// Menubar Example Components
const MenubarApplication = () => (
  <CarbonMenubar>
    <CarbonMenubarMenu>
      <CarbonMenubarTrigger>File</CarbonMenubarTrigger>
      <CarbonMenubarContent>
        <CarbonMenubarItem>
          New <CarbonMenubarShortcut>⌘N</CarbonMenubarShortcut>
        </CarbonMenubarItem>
        <CarbonMenubarItem>
          Open <CarbonMenubarShortcut>⌘O</CarbonMenubarShortcut>
        </CarbonMenubarItem>
        <CarbonMenubarSeparator />
        <CarbonMenubarItem>
          Save <CarbonMenubarShortcut>⌘S</CarbonMenubarShortcut>
        </CarbonMenubarItem>
      </CarbonMenubarContent>
    </CarbonMenubarMenu>
    <CarbonMenubarMenu>
      <CarbonMenubarTrigger>Edit</CarbonMenubarTrigger>
      <CarbonMenubarContent>
        <CarbonMenubarItem>
          Undo <CarbonMenubarShortcut>⌘Z</CarbonMenubarShortcut>
        </CarbonMenubarItem>
        <CarbonMenubarItem>
          Redo <CarbonMenubarShortcut>⇧⌘Z</CarbonMenubarShortcut>
        </CarbonMenubarItem>
      </CarbonMenubarContent>
    </CarbonMenubarMenu>
    <CarbonMenubarMenu>
      <CarbonMenubarTrigger>View</CarbonMenubarTrigger>
      <CarbonMenubarContent>
        <CarbonMenubarCheckboxItem checked>
          Show Toolbar
        </CarbonMenubarCheckboxItem>
        <CarbonMenubarCheckboxItem>
          Show Sidebar
        </CarbonMenubarCheckboxItem>
      </CarbonMenubarContent>
    </CarbonMenubarMenu>
  </CarbonMenubar>
);

const MenubarWithOptions = () => (
  <CarbonMenubar>
    <CarbonMenubarMenu>
      <CarbonMenubarTrigger>View</CarbonMenubarTrigger>
      <CarbonMenubarContent>
        <CarbonMenubarCheckboxItem checked>
          Show Toolbar
        </CarbonMenubarCheckboxItem>
        <CarbonMenubarCheckboxItem>
          Show Sidebar
        </CarbonMenubarCheckboxItem>
        <CarbonMenubarSeparator />
        <CarbonMenubarRadioGroup value="comfortable">
          <CarbonMenubarRadioItem value="compact">
            Compact
          </CarbonMenubarRadioItem>
          <CarbonMenubarRadioItem value="comfortable">
            Comfortable
          </CarbonMenubarRadioItem>
        </CarbonMenubarRadioGroup>
      </CarbonMenubarContent>
    </CarbonMenubarMenu>
  </CarbonMenubar>
);

// Sidebar Example Component
const SidebarBasic = () => (
  <div className="h-96 border border-ui-03">
    <CarbonSidebarProvider>
      <CarbonSidebar>
        <CarbonSidebarHeader>
          <h4 className="px-4 py-2 text-text-01">Application</h4>
        </CarbonSidebarHeader>
        <CarbonSidebarContent>
          <CarbonSidebarGroup>
            <CarbonSidebarGroupLabel>Navigation</CarbonSidebarGroupLabel>
            <CarbonSidebarGroupContent>
              <CarbonSidebarMenu>
                <CarbonSidebarMenuItem>
                  <CarbonSidebarMenuButton>
                    <Home className="w-4 h-4" />
                    <span>Home</span>
                  </CarbonSidebarMenuButton>
                </CarbonSidebarMenuItem>
                <CarbonSidebarMenuItem>
                  <CarbonSidebarMenuButton>
                    <Users className="w-4 h-4" />
                    <span>Users</span>
                  </CarbonSidebarMenuButton>
                </CarbonSidebarMenuItem>
                <CarbonSidebarMenuItem>
                  <CarbonSidebarMenuButton>
                    <Settings className="w-4 h-4" />
                    <span>Settings</span>
                  </CarbonSidebarMenuButton>
                </CarbonSidebarMenuItem>
              </CarbonSidebarMenu>
            </CarbonSidebarGroupContent>
          </CarbonSidebarGroup>
        </CarbonSidebarContent>
      </CarbonSidebar>
      <CarbonSidebarInset>
        <header className="flex h-12 items-center gap-2 border-b border-ui-03 px-4">
          <CarbonSidebarTrigger />
          <h4 className="text-text-01">Dashboard</h4>
        </header>
        <div className="p-4 text-text-01">
          <p>Main content area</p>
        </div>
      </CarbonSidebarInset>
    </CarbonSidebarProvider>
  </div>
);

// Scroll Area Examples
export const scrollAreaExamples = [
  {
    name: 'Vertical Scroll',
    component: <ScrollAreaVertical />,
    code: `import { CarbonScrollArea } from './components/carbon/CarbonScrollArea';

function Example() {
  return (
    <CarbonScrollArea className="h-72 w-80 p-4">
      <div className="space-y-2">
        {Array.from({ length: 50 }).map((_, i) => (
          <div key={i} className="text-text-01">
            Item {i + 1}
          </div>
        ))}
      </div>
    </CarbonScrollArea>
  );
}`,
  },
  {
    name: 'Horizontal Scroll',
    component: <ScrollAreaHorizontal />,
    code: `import { CarbonScrollArea } from './components/carbon/CarbonScrollArea';

function Example() {
  return (
    <CarbonScrollArea orientation="horizontal" className="w-96 whitespace-nowrap p-4">
      <div className="flex gap-4">
        {Array.from({ length: 20 }).map((_, i) => (
          <div key={i} className="text-text-01 inline-block">
            Item {i + 1}
          </div>
        ))}
      </div>
    </CarbonScrollArea>
  );
}`,
  },
  {
    name: 'Content List',
    component: <ScrollAreaContent />,
    code: `import { CarbonScrollArea } from './components/carbon/CarbonScrollArea';

function Example() {
  const tags = [
    'React', 'TypeScript', 'Tailwind', 'Next.js', 'Node.js',
    'GraphQL', 'MongoDB', 'PostgreSQL', 'Redis', 'Docker',
    'Kubernetes', 'AWS', 'Azure', 'GCP', 'CI/CD'
  ];

  return (
    <CarbonScrollArea className="h-48 w-80 p-4">
      <div className="space-y-3">
        {tags.map((tag) => (
          <div key={tag} className="text-text-01 p-2 bg-layer-02 border-l-2 border-interactive-01">
            {tag}
          </div>
        ))}
      </div>
    </CarbonScrollArea>
  );
}`,
  },
];

// Navigation Menu Examples
export const navigationMenuExamples = [
  {
    name: 'Basic Navigation',
    component: <NavigationMenuBasic />,
    code: `import {
  CarbonNavigationMenu,
  CarbonNavigationMenuList,
  CarbonNavigationMenuItem,
  CarbonNavigationMenuTrigger,
  CarbonNavigationMenuContent,
  CarbonNavigationMenuLink,
} from './components/carbon/CarbonNavigationMenu';

function Example() {
  return (
    <CarbonNavigationMenu>
      <CarbonNavigationMenuList>
        <CarbonNavigationMenuItem>
          <CarbonNavigationMenuTrigger>Products</CarbonNavigationMenuTrigger>
          <CarbonNavigationMenuContent>
            <ul className="grid gap-3 p-4 w-[400px]">
              <li>
                <CarbonNavigationMenuLink href="#" className="block">
                  <div className="font-medium mb-1">Product A</div>
                  <p className="text-sm text-text-02">Description of product A</p>
                </CarbonNavigationMenuLink>
              </li>
              <li>
                <CarbonNavigationMenuLink href="#" className="block">
                  <div className="font-medium mb-1">Product B</div>
                  <p className="text-sm text-text-02">Description of product B</p>
                </CarbonNavigationMenuLink>
              </li>
            </ul>
          </CarbonNavigationMenuContent>
        </CarbonNavigationMenuItem>
      </CarbonNavigationMenuList>
    </CarbonNavigationMenu>
  );
}`,
  },
];

// Menubar Examples
export const menubarExamples = [
  {
    name: 'Application Menu',
    component: <MenubarApplication />,
    code: `import {
  CarbonMenubar,
  CarbonMenubarMenu,
  CarbonMenubarTrigger,
  CarbonMenubarContent,
  CarbonMenubarItem,
  CarbonMenubarSeparator,
  CarbonMenubarShortcut,
} from './components/carbon/CarbonMenubar';

function Example() {
  return (
    <CarbonMenubar>
      <CarbonMenubarMenu>
        <CarbonMenubarTrigger>File</CarbonMenubarTrigger>
        <CarbonMenubarContent>
          <CarbonMenubarItem>
            New <CarbonMenubarShortcut>⌘N</CarbonMenubarShortcut>
          </CarbonMenubarItem>
          <CarbonMenubarItem>
            Open <CarbonMenubarShortcut>⌘O</CarbonMenubarShortcut>
          </CarbonMenubarItem>
          <CarbonMenubarSeparator />
          <CarbonMenubarItem>
            Save <CarbonMenubarShortcut>⌘S</CarbonMenubarShortcut>
          </CarbonMenubarItem>
        </CarbonMenubarContent>
      </CarbonMenubarMenu>
      <CarbonMenubarMenu>
        <CarbonMenubarTrigger>Edit</CarbonMenubarTrigger>
        <CarbonMenubarContent>
          <CarbonMenubarItem>
            Undo <CarbonMenubarShortcut>⌘Z</CarbonMenubarShortcut>
          </CarbonMenubarItem>
          <CarbonMenubarItem>
            Redo <CarbonMenubarShortcut>⇧⌘Z</CarbonMenubarShortcut>
          </CarbonMenubarItem>
        </CarbonMenubarContent>
      </CarbonMenubarMenu>
    </CarbonMenubar>
  );
}`,
  },
  {
    name: 'With Options',
    component: <MenubarWithOptions />,
    code: `import {
  CarbonMenubar,
  CarbonMenubarMenu,
  CarbonMenubarTrigger,
  CarbonMenubarContent,
  CarbonMenubarCheckboxItem,
  CarbonMenubarRadioGroup,
  CarbonMenubarRadioItem,
} from './components/carbon/CarbonMenubar';

function Example() {
  return (
    <CarbonMenubar>
      <CarbonMenubarMenu>
        <CarbonMenubarTrigger>View</CarbonMenubarTrigger>
        <CarbonMenubarContent>
          <CarbonMenubarCheckboxItem checked>
            Show Toolbar
          </CarbonMenubarCheckboxItem>
          <CarbonMenubarCheckboxItem>
            Show Sidebar
          </CarbonMenubarCheckboxItem>
          <CarbonMenubarRadioGroup value="comfortable">
            <CarbonMenubarRadioItem value="compact">
              Compact
            </CarbonMenubarRadioItem>
            <CarbonMenubarRadioItem value="comfortable">
              Comfortable
            </CarbonMenubarRadioItem>
          </CarbonMenubarRadioGroup>
        </CarbonMenubarContent>
      </CarbonMenubarMenu>
    </CarbonMenubar>
  );
}`,
  },
];

// Sidebar Examples
export const sidebarExamples = [
  {
    name: 'Basic Sidebar',
    component: <SidebarBasic />,
    code: `import {
  CarbonSidebarProvider,
  CarbonSidebar,
  CarbonSidebarHeader,
  CarbonSidebarContent,
  CarbonSidebarGroup,
  CarbonSidebarGroupLabel,
  CarbonSidebarGroupContent,
  CarbonSidebarMenu,
  CarbonSidebarMenuItem,
  CarbonSidebarMenuButton,
  CarbonSidebarInset,
  CarbonSidebarTrigger,
} from './components/carbon/CarbonSidebar';
import { Home, Settings, Users } from 'lucide-react';

function Example() {
  return (
    <CarbonSidebarProvider>
      <CarbonSidebar>
        <CarbonSidebarHeader>
          <h4 className="px-4 py-2 text-text-01">Application</h4>
        </CarbonSidebarHeader>
        <CarbonSidebarContent>
          <CarbonSidebarGroup>
            <CarbonSidebarGroupLabel>Navigation</CarbonSidebarGroupLabel>
            <CarbonSidebarGroupContent>
              <CarbonSidebarMenu>
                <CarbonSidebarMenuItem>
                  <CarbonSidebarMenuButton>
                    <Home className="w-4 h-4" />
                    <span>Home</span>
                  </CarbonSidebarMenuButton>
                </CarbonSidebarMenuItem>
                <CarbonSidebarMenuItem>
                  <CarbonSidebarMenuButton>
                    <Users className="w-4 h-4" />
                    <span>Users</span>
                  </CarbonSidebarMenuButton>
                </CarbonSidebarMenuItem>
                <CarbonSidebarMenuItem>
                  <CarbonSidebarMenuButton>
                    <Settings className="w-4 h-4" />
                    <span>Settings</span>
                  </CarbonSidebarMenuButton>
                </CarbonSidebarMenuItem>
              </CarbonSidebarMenu>
            </CarbonSidebarGroupContent>
          </CarbonSidebarGroup>
        </CarbonSidebarContent>
      </CarbonSidebar>
      <CarbonSidebarInset>
        <header className="flex h-12 items-center gap-2 border-b border-ui-03 px-4">
          <CarbonSidebarTrigger />
          <h4 className="text-text-01">Dashboard</h4>
        </header>
        <div className="p-4 text-text-01">
          <p>Main content area</p>
        </div>
      </CarbonSidebarInset>
    </CarbonSidebarProvider>
  );
}`,
  },
];
