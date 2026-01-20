import React, { useState, useMemo, useCallback } from 'react';
import { Package, LayoutGrid, Navigation } from 'lucide-react';
import { componentsData, categories } from './data/components';
import { AppHeader } from './components/layout/AppHeader';
import { AppSidebar } from './components/layout/AppSidebar';
import { AppHomeContent } from './components/layout/AppHomeContent';
import { AppComponentDetail } from './components/layout/AppComponentDetail';
import { useDarkMode } from './hooks/useDarkMode';
import { CategoryIconMap } from './types';
import {
  buttonExamples,
  inputExamples,
  cardExamples,
  dataTableExamples,
  tabsExamples,
  breadcrumbExamples,
  paginationExamples,
  selectExamples,
  listExamples,
  dropdownMenuExamples,
  contextMenuExamples,
  accordionExamples,
  badgeExamples,
  carouselExamples,
  checkboxExamples,
  collapsibleExamples,
  typographyExamples,
} from './components/showcase/examples';
import {
  comboboxExamples,
  dialogExamples,
  alertDialogExamples,
  drawerExamples,
  hoverCardExamples,
  popoverExamples,
  sheetExamples,
  skeletonExamples,
  toastExamples,
  tooltipExamples,
} from './components/showcase/dialogExamples';
import {
  calendarExamples,
  datePickerExamples,
  emptyExamples,
  resizableExamples,
  separatorExamples,
  sliderExamples,
  spinnerExamples,
  switchExamples,
  textareaExamples,
} from './components/showcase/newComponentExamples2';
import {
  radioGroupExamples,
  toggleExamples,
  toggleGroupExamples,
  inputGroupExamples,
} from './components/showcase/newComponentExamples3';
import {
  scrollAreaExamples,
  navigationMenuExamples,
  menubarExamples,
  sidebarExamples,
} from './components/showcase/newComponentExamples4';

const componentExamples: Record<string, any> = {
  button: buttonExamples,
  input: inputExamples,
  card: cardExamples,
  'data-table': dataTableExamples,
  tabs: tabsExamples,
  breadcrumb: breadcrumbExamples,
  pagination: paginationExamples,
  select: selectExamples,
  list: listExamples,
  'dropdown-menu': dropdownMenuExamples,
  'context-menu': contextMenuExamples,
  accordion: accordionExamples,
  badge: badgeExamples,
  carousel: carouselExamples,
  checkbox: checkboxExamples,
  collapsible: collapsibleExamples,
  typography: typographyExamples,
  combobox: comboboxExamples,
  dialog: dialogExamples,
  'alert-dialog': alertDialogExamples,
  drawer: drawerExamples,
  'hover-card': hoverCardExamples,
  popover: popoverExamples,
  sheet: sheetExamples,
  skeleton: skeletonExamples,
  toast: toastExamples,
  tooltip: tooltipExamples,
  calendar: calendarExamples,
  'date-picker': datePickerExamples,
  empty: emptyExamples,
  resizable: resizableExamples,
  separator: separatorExamples,
  slider: sliderExamples,
  spinner: spinnerExamples,
  switch: switchExamples,
  textarea: textareaExamples,
  'radio-group': radioGroupExamples,
  toggle: toggleExamples,
  'toggle-group': toggleGroupExamples,
  'input-group': inputGroupExamples,
  'scroll-area': scrollAreaExamples,
  'navigation-menu': navigationMenuExamples,
  menubar: menubarExamples,
  sidebar: sidebarExamples,
};

const categoryIcons: CategoryIconMap = {
  basic: <Package className="w-5 h-5" />,
  'data-display': <LayoutGrid className="w-5 h-5" />,
  navigation: <Navigation className="w-5 h-5" />,
};

export default function App() {
  const { darkMode, setDarkMode } = useDarkMode();
  const [selectedComponent, setSelectedComponent] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [showHome, setShowHome] = useState(true);

  const selectedComponentData = useMemo(
    () => selectedComponent ? componentsData.find(c => c.id === selectedComponent) : null,
    [selectedComponent]
  );

  const handleComponentSelect = useCallback((id: string) => {
    setSelectedComponent(id);
    setShowHome(false);
  }, []);

  const handleHomeClick = useCallback(() => {
    setShowHome(true);
    setSelectedComponent(null);
  }, []);

  return (
    <div className="h-screen flex flex-col bg-background">
      <AppHeader
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      <div className="flex flex-1 overflow-hidden">
        {sidebarOpen && (
          <AppSidebar
            categories={categories}
            componentsData={componentsData}
            categoryIcons={categoryIcons}
            selectedComponent={selectedComponent}
            onComponentSelect={handleComponentSelect}
            onHomeClick={handleHomeClick}
            showHome={showHome}
          />
        )}

        <main className="flex-1 overflow-y-auto">
          <div className="max-w-7xl mx-auto p-[var(--spacing-07)]">
            {showHome ? (
              <AppHomeContent
                categories={categories}
                componentsData={componentsData}
                categoryIcons={categoryIcons}
              />
            ) : selectedComponentData ? (
              <AppComponentDetail
                componentData={selectedComponentData}
                componentExamples={componentExamples}
              />
            ) : null}
          </div>
        </main>
      </div>
    </div>
  );
}
