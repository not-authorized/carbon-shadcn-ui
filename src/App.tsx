import React, { useState } from 'react';
import { Moon, Sun, Menu, X, Home, Package, LayoutGrid, Navigation } from 'lucide-react';
import { componentsData, categories } from './data/components';
import { ComponentPreview } from './components/showcase/ComponentPreview';
import { PropsTable } from './components/showcase/PropsTable';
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

const categoryIcons: Record<string, React.ReactNode> = {
  basic: <Package className="w-5 h-5" />,
  'data-display': <LayoutGrid className="w-5 h-5" />,
  navigation: <Navigation className="w-5 h-5" />,
};

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [selectedComponent, setSelectedComponent] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [showHome, setShowHome] = useState(true);

  React.useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const selectedComponentData = React.useMemo(
    () => selectedComponent ? componentsData.find(c => c.id === selectedComponent) : null,
    [selectedComponent]
  );

  const handleComponentSelect = React.useCallback((id: string) => {
    setSelectedComponent(id);
    setShowHome(false);
  }, []);

  const handleHomeClick = React.useCallback(() => {
    setShowHome(true);
    setSelectedComponent(null);
  }, []);

  return (
    <div className="h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="h-12 bg-ui-05 text-text-04 flex items-center justify-between px-[var(--spacing-05)] border-b border-ui-03">
        <div className="flex items-center gap-[var(--spacing-04)]">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-[var(--spacing-02)] hover:bg-hover-ui/20 transition-colors"
            aria-label="Toggle sidebar"
          >
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <h1 className="font-semibold">Carbon Component Library</h1>
        </div>
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="p-[var(--spacing-02)] hover:bg-hover-ui/20 transition-colors rounded"
          aria-label="Toggle theme"
        >
          {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        {sidebarOpen && (
          <aside className="w-64 bg-layer-01 border-r border-ui-03 overflow-y-auto">
            <nav className="p-[var(--spacing-04)]">
              <button
                onClick={handleHomeClick}
                className={`w-full flex items-center gap-[var(--spacing-03)] px-[var(--spacing-04)] py-[var(--spacing-03)] mb-[var(--spacing-04)] transition-colors ${
                  showHome
                    ? 'bg-interactive-01 text-text-04'
                    : 'text-text-01 hover:bg-hover-ui'
                }`}
              >
                <Home className="w-5 h-5" />
                <span>Home</span>
              </button>

              {categories.map((category) => (
                <div key={category.id} className="mb-[var(--spacing-05)]">
                  <div className="flex items-center gap-[var(--spacing-02)] px-[var(--spacing-04)] py-[var(--spacing-02)] mb-[var(--spacing-02)]">
                    {categoryIcons[category.id]}
                    <h3 className="text-text-01 font-semibold text-sm">{category.name}</h3>
                  </div>
                  <ul className="space-y-[var(--spacing-01)]">
                    {componentsData
                      .filter((comp) => comp.category === category.id)
                      .map((component) => (
                        <li key={component.id}>
                          <button
                            onClick={() => handleComponentSelect(component.id)}
                            className={`w-full text-left px-[var(--spacing-04)] py-[var(--spacing-02)] transition-colors ${
                              selectedComponent === component.id
                                ? 'bg-layer-accent-01 text-text-01 border-l-4 border-interactive-01'
                                : 'text-text-02 hover:bg-hover-ui hover:text-text-01'
                            }`}
                          >
                            {component.name}
                          </button>
                        </li>
                      ))}
                  </ul>
                </div>
              ))}
            </nav>
          </aside>
        )}

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-7xl mx-auto p-[var(--spacing-07)]">
            {showHome ? (
              <div>
                <div className="mb-[var(--spacing-09)]">
                  <h1 className="text-text-01 mb-[var(--spacing-04)]">
                    Carbon Component Library
                  </h1>
                  <p className="text-text-02 max-w-3xl text-lg">
                    A comprehensive collection of React components following the Carbon Design System principles.
                    Built with TypeScript, Tailwind CSS, and designed for modern web applications.
                  </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-[var(--spacing-05)] mb-[var(--spacing-09)]">
                  {categories.map((category) => (
                    <div
                      key={category.id}
                      className="bg-layer-01 border-l-4 border-interactive-01 p-[var(--spacing-05)] hover:bg-hover-ui transition-colors"
                    >
                      <div className="flex items-center gap-[var(--spacing-03)] mb-[var(--spacing-03)]">
                        <div className="text-interactive-01">
                          {categoryIcons[category.id]}
                        </div>
                        <h3 className="text-text-01">{category.name}</h3>
                      </div>
                      <p className="text-text-02 mb-[var(--spacing-04)]">{category.description}</p>
                      <p className="text-text-03 text-sm">
                        {componentsData.filter((c) => c.category === category.id).length} components
                      </p>
                    </div>
                  ))}
                </div>

                <div className="bg-layer-01 border-l-4 border-interactive-01 p-[var(--spacing-06)]">
                  <h2 className="text-text-01 mb-[var(--spacing-04)]">Getting Started</h2>
                  <div className="space-y-[var(--spacing-04)] text-text-02">
                    <p>
                      This component library provides a set of reusable React components that follow the Carbon Design System's
                      design principles, including its color palette, spacing scale, and interaction patterns.
                    </p>
                    <h5 className="text-text-01 mt-[var(--spacing-05)]">Features</h5>
                    <ul className="list-disc list-inside space-y-[var(--spacing-02)] ml-[var(--spacing-03)]">
                      <li>Built with React and TypeScript for type safety</li>
                      <li>Styled with Tailwind CSS using Carbon Design System tokens</li>
                      <li>Dark mode support out of the box</li>
                      <li>Fully accessible components following WCAG guidelines</li>
                      <li>Copy-paste ready code examples</li>
                      <li>Comprehensive props documentation</li>
                      <li>Usage examples and best practices</li>
                    </ul>
                    <h5 className="text-text-01 mt-[var(--spacing-05)]">How to Use</h5>
                    <ol className="list-decimal list-inside space-y-[var(--spacing-02)] ml-[var(--spacing-03)]">
                      <li>Browse components from the sidebar navigation</li>
                      <li>View live previews and different component variations</li>
                      <li>Toggle between preview and code view to see implementation</li>
                      <li>Copy the code snippets and paste them into your application</li>
                      <li>Refer to the props documentation for customization options</li>
                      <li>Follow the best practices for optimal usage</li>
                    </ol>
                  </div>
                </div>
              </div>
            ) : selectedComponentData ? (
              <div>
                {/* Component Header */}
                <div className="mb-[var(--spacing-07)]">
                  <h1 className="text-text-01 mb-[var(--spacing-03)]">
                    {selectedComponentData.name}
                  </h1>
                  <p className="text-text-02 text-lg max-w-3xl">
                    {selectedComponentData.description}
                  </p>
                </div>

                {/* Component Preview */}
                <div className="mb-[var(--spacing-07)]">
                  <h3 className="text-text-01 mb-[var(--spacing-04)]">Examples</h3>
                  <ComponentPreview variations={componentExamples[selectedComponent!] || []} />
                </div>

                {/* Props Documentation */}
                {selectedComponentData.props.length > 0 && (
                  <PropsTable props={selectedComponentData.props} />
                )}

                {/* Usage Guidelines */}
                <div className="mt-[var(--spacing-07)]">
                  <h4 className="mb-[var(--spacing-04)] text-text-01">Usage</h4>
                  <div className="bg-layer-01 border-l-4 border-ui-03 p-[var(--spacing-05)]">
                    <p className="text-text-02 whitespace-pre-line">{selectedComponentData.usage}</p>
                  </div>
                </div>

                {/* Best Practices */}
                {selectedComponentData.bestPractices.length > 0 && (
                  <div className="mt-[var(--spacing-07)]">
                    <h4 className="mb-[var(--spacing-04)] text-text-01">Best Practices</h4>
                    <div className="bg-layer-01 border-l-4 border-support-success p-[var(--spacing-05)]">
                      <ul className="space-y-[var(--spacing-03)] text-text-02">
                        {selectedComponentData.bestPractices.map((practice, index) => (
                          <li key={index} className="flex gap-[var(--spacing-03)]">
                            <span className="text-support-success mt-1">✓</span>
                            <span>{practice}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            ) : null}
          </div>
        </main>
      </div>
    </div>
  );
}
