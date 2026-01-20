import React from 'react';
import { PropDefinition } from '../components/showcase/PropsTable';

export interface ComponentData {
  id: string;
  name: string;
  category: string;
  description: string;
  props: PropDefinition[];
  usage: string;
  bestPractices: string[];
}

export interface Category {
  id: string;
  name: string;
  description: string;
}

export type CategoryIconMap = Record<string, React.ReactNode>;

export interface AppSidebarProps {
  categories: Category[];
  componentsData: ComponentData[];
  categoryIcons: CategoryIconMap;
  selectedComponent: string | null;
  onComponentSelect: (id: string) => void;
  onHomeClick: () => void;
  showHome: boolean;
}

export interface AppHeaderProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
}

export interface AppHomeContentProps {
  categories: Category[];
  componentsData: ComponentData[];
  categoryIcons: CategoryIconMap;
}

export interface AppComponentDetailProps {
  componentData: ComponentData;
  componentExamples: Record<string, any>;
}
