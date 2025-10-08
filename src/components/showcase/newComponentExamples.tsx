import React from 'react';
import { Bell, Settings, Mail } from 'lucide-react';
import { CarbonAccordion, CarbonAccordionItem, CarbonAccordionTrigger, CarbonAccordionContent } from '../carbon/CarbonAccordion';
import { CarbonBadge } from '../carbon/CarbonBadge';
import { CarbonCarousel, CarbonCarouselContent, CarbonCarouselItem, CarbonCarouselNext, CarbonCarouselPrevious } from '../carbon/CarbonCarousel';
import { CarbonCheckbox } from '../carbon/CarbonCheckbox';
import { CarbonCollapsible, CarbonCollapsibleTrigger, CarbonCollapsibleContent } from '../carbon/CarbonCollapsible';
import { CarbonTypography, CarbonHeading1, CarbonHeading2, CarbonHeading3, CarbonBodyText, CarbonCaption } from '../carbon/CarbonTypography';
import { ComponentVariation } from './ComponentPreview';

// Accordion Examples
export const accordionExamples: ComponentVariation[] = [
  {
    name: 'Basic',
    component: (
      <div className="w-full max-w-2xl">
        <CarbonAccordion type="single" collapsible>
          <CarbonAccordionItem value="item-1">
            <CarbonAccordionTrigger>What is Carbon Design System?</CarbonAccordionTrigger>
            <CarbonAccordionContent>
              Carbon is IBM's open source design system for products and digital experiences. With the IBM Design Language as its foundation, the system consists of working code, design tools and resources, human interface guidelines, and a vibrant community of contributors.
            </CarbonAccordionContent>
          </CarbonAccordionItem>
          <CarbonAccordionItem value="item-2">
            <CarbonAccordionTrigger>How do I get started?</CarbonAccordionTrigger>
            <CarbonAccordionContent>
              Start by exploring the component library and selecting the components that best fit your needs. Each component includes usage guidelines, props documentation, and code examples to help you integrate them into your application.
            </CarbonAccordionContent>
          </CarbonAccordionItem>
          <CarbonAccordionItem value="item-3">
            <CarbonAccordionTrigger>Is it accessible?</CarbonAccordionTrigger>
            <CarbonAccordionContent>
              Yes, all Carbon components are built with accessibility in mind, following WCAG 2.1 Level AA guidelines. They include proper ARIA labels, keyboard navigation, and screen reader support.
            </CarbonAccordionContent>
          </CarbonAccordionItem>
        </CarbonAccordion>
      </div>
    ),
    code: `import { CarbonAccordion, CarbonAccordionItem, CarbonAccordionTrigger, CarbonAccordionContent } from './components/carbon/CarbonAccordion';

export default function Example() {
  return (
    <CarbonAccordion type="single" collapsible>
      <CarbonAccordionItem value="item-1">
        <CarbonAccordionTrigger>What is Carbon Design System?</CarbonAccordionTrigger>
        <CarbonAccordionContent>
          Carbon is IBM's open source design system...
        </CarbonAccordionContent>
      </CarbonAccordionItem>
      <CarbonAccordionItem value="item-2">
        <CarbonAccordionTrigger>How do I get started?</CarbonAccordionTrigger>
        <CarbonAccordionContent>
          Start by exploring the component library...
        </CarbonAccordionContent>
      </CarbonAccordionItem>
    </CarbonAccordion>
  );
}`,
  },
  {
    name: 'Multiple Open',
    component: (
      <div className="w-full max-w-2xl">
        <CarbonAccordion type="multiple">
          <CarbonAccordionItem value="item-1">
            <CarbonAccordionTrigger>Features</CarbonAccordionTrigger>
            <CarbonAccordionContent>
              Comprehensive component library, dark mode support, TypeScript support, and extensive documentation.
            </CarbonAccordionContent>
          </CarbonAccordionItem>
          <CarbonAccordionItem value="item-2">
            <CarbonAccordionTrigger>Benefits</CarbonAccordionTrigger>
            <CarbonAccordionContent>
              Faster development, consistent user experience, and reduced maintenance costs.
            </CarbonAccordionContent>
          </CarbonAccordionItem>
        </CarbonAccordion>
      </div>
    ),
    code: `import { CarbonAccordion, CarbonAccordionItem, CarbonAccordionTrigger, CarbonAccordionContent } from './components/carbon/CarbonAccordion';

export default function Example() {
  return (
    <CarbonAccordion type="multiple">
      <CarbonAccordionItem value="item-1">
        <CarbonAccordionTrigger>Features</CarbonAccordionTrigger>
        <CarbonAccordionContent>
          Comprehensive component library...
        </CarbonAccordionContent>
      </CarbonAccordionItem>
    </CarbonAccordion>
  );
}`,
  },
];

// Badge Examples
export const badgeExamples: ComponentVariation[] = [
  {
    name: 'Variants',
    component: (
      <div className="flex flex-wrap gap-3">
        <CarbonBadge>Default</CarbonBadge>
        <CarbonBadge variant="info">Info</CarbonBadge>
        <CarbonBadge variant="success">Success</CarbonBadge>
        <CarbonBadge variant="warning">Warning</CarbonBadge>
        <CarbonBadge variant="error">Error</CarbonBadge>
        <CarbonBadge variant="outline">Outline</CarbonBadge>
      </div>
    ),
    code: `import { CarbonBadge } from './components/carbon/CarbonBadge';

export default function Example() {
  return (
    <div className="flex gap-3">
      <CarbonBadge>Default</CarbonBadge>
      <CarbonBadge variant="info">Info</CarbonBadge>
      <CarbonBadge variant="success">Success</CarbonBadge>
      <CarbonBadge variant="warning">Warning</CarbonBadge>
      <CarbonBadge variant="error">Error</CarbonBadge>
      <CarbonBadge variant="outline">Outline</CarbonBadge>
    </div>
  );
}`,
  },
  {
    name: 'Sizes',
    component: (
      <div className="flex flex-wrap items-center gap-3">
        <CarbonBadge size="sm">Small</CarbonBadge>
        <CarbonBadge size="md">Medium</CarbonBadge>
        <CarbonBadge size="lg">Large</CarbonBadge>
      </div>
    ),
    code: `import { CarbonBadge } from './components/carbon/CarbonBadge';

export default function Example() {
  return (
    <div className="flex items-center gap-3">
      <CarbonBadge size="sm">Small</CarbonBadge>
      <CarbonBadge size="md">Medium</CarbonBadge>
      <CarbonBadge size="lg">Large</CarbonBadge>
    </div>
  );
}`,
  },
  {
    name: 'With Icons',
    component: (
      <div className="flex flex-wrap gap-3">
        <CarbonBadge variant="info" className="gap-1">
          <Bell className="w-3 h-3" />
          3 new
        </CarbonBadge>
        <CarbonBadge variant="success" className="gap-1">
          <Settings className="w-3 h-3" />
          Active
        </CarbonBadge>
        <CarbonBadge variant="error" className="gap-1">
          <Mail className="w-3 h-3" />
          Unread
        </CarbonBadge>
      </div>
    ),
    code: `import { CarbonBadge } from './components/carbon/CarbonBadge';
import { Bell, Settings, Mail } from 'lucide-react';

export default function Example() {
  return (
    <div className="flex gap-3">
      <CarbonBadge variant="info" className="gap-1">
        <Bell className="w-3 h-3" />
        3 new
      </CarbonBadge>
      <CarbonBadge variant="success" className="gap-1">
        <Settings className="w-3 h-3" />
        Active
      </CarbonBadge>
    </div>
  );
}`,
  },
];

// Carousel Examples
export const carouselExamples: ComponentVariation[] = [
  {
    name: 'Basic',
    component: (
      <div className="w-full max-w-2xl">
        <CarbonCarousel>
          <CarbonCarouselContent>
            <CarbonCarouselItem>
              <div className="h-64 bg-layer-01 flex items-center justify-center">
                <div className="text-center">
                  <h3 className="text-text-01 mb-2">Slide 1</h3>
                  <p className="text-text-02">First carousel item</p>
                </div>
              </div>
            </CarbonCarouselItem>
            <CarbonCarouselItem>
              <div className="h-64 bg-layer-02 flex items-center justify-center">
                <div className="text-center">
                  <h3 className="text-text-01 mb-2">Slide 2</h3>
                  <p className="text-text-02">Second carousel item</p>
                </div>
              </div>
            </CarbonCarouselItem>
            <CarbonCarouselItem>
              <div className="h-64 bg-layer-01 flex items-center justify-center">
                <div className="text-center">
                  <h3 className="text-text-01 mb-2">Slide 3</h3>
                  <p className="text-text-02">Third carousel item</p>
                </div>
              </div>
            </CarbonCarouselItem>
          </CarbonCarouselContent>
          <CarbonCarouselPrevious />
          <CarbonCarouselNext />
        </CarbonCarousel>
      </div>
    ),
    code: `import { CarbonCarousel, CarbonCarouselContent, CarbonCarouselItem, CarbonCarouselNext, CarbonCarouselPrevious } from './components/carbon/CarbonCarousel';

export default function Example() {
  return (
    <CarbonCarousel>
      <CarbonCarouselContent>
        <CarbonCarouselItem>
          <div className="h-64 bg-layer-01 flex items-center justify-center">
            <h3>Slide 1</h3>
          </div>
        </CarbonCarouselItem>
        <CarbonCarouselItem>
          <div className="h-64 bg-layer-02 flex items-center justify-center">
            <h3>Slide 2</h3>
          </div>
        </CarbonCarouselItem>
      </CarbonCarouselContent>
      <CarbonCarouselPrevious />
      <CarbonCarouselNext />
    </CarbonCarousel>
  );
}`,
  },
];

// Checkbox Examples
export const checkboxExamples: ComponentVariation[] = [
  {
    name: 'Basic',
    component: (
      <div className="space-y-4">
        <CarbonCheckbox id="checkbox-1" label="Accept terms and conditions" />
        <CarbonCheckbox 
          id="checkbox-2" 
          label="Subscribe to newsletter" 
          helperText="Get the latest updates and news"
        />
        <CarbonCheckbox id="checkbox-3" label="Disabled checkbox" disabled />
      </div>
    ),
    code: `import { CarbonCheckbox } from './components/carbon/CarbonCheckbox';

export default function Example() {
  return (
    <div className="space-y-4">
      <CarbonCheckbox id="checkbox-1" label="Accept terms and conditions" />
      <CarbonCheckbox 
        id="checkbox-2" 
        label="Subscribe to newsletter" 
        helperText="Get the latest updates and news"
      />
      <CarbonCheckbox id="checkbox-3" label="Disabled checkbox" disabled />
    </div>
  );
}`,
  },
  {
    name: 'Error State',
    component: (
      <div className="space-y-4">
        <CarbonCheckbox 
          id="checkbox-error" 
          label="I agree to the terms" 
          error
          errorText="You must accept the terms to continue"
        />
      </div>
    ),
    code: `import { CarbonCheckbox } from './components/carbon/CarbonCheckbox';

export default function Example() {
  return (
    <CarbonCheckbox 
      id="checkbox-error" 
      label="I agree to the terms" 
      error
      errorText="You must accept the terms to continue"
    />
  );
}`,
  },
  {
    name: 'Indeterminate',
    component: (
      <div className="space-y-4">
        <CarbonCheckbox 
          id="checkbox-indeterminate" 
          label="Select all items" 
          indeterminate
        />
      </div>
    ),
    code: `import { CarbonCheckbox } from './components/carbon/CarbonCheckbox';

export default function Example() {
  return (
    <CarbonCheckbox 
      id="checkbox-indeterminate" 
      label="Select all items" 
      indeterminate
    />
  );
}`,
  },
];

// Collapsible Examples
export const collapsibleExamples: ComponentVariation[] = [
  {
    name: 'Basic',
    component: (
      <div className="w-full max-w-2xl bg-layer-01 border border-ui-03">
        <CarbonCollapsible>
          <CarbonCollapsibleTrigger>
            Show more details
          </CarbonCollapsibleTrigger>
          <CarbonCollapsibleContent>
            <p>This is additional content that can be toggled. It includes more detailed information that might not be necessary to show all the time.</p>
            <ul className="mt-2 space-y-1 list-disc list-inside">
              <li>Additional detail 1</li>
              <li>Additional detail 2</li>
              <li>Additional detail 3</li>
            </ul>
          </CarbonCollapsibleContent>
        </CarbonCollapsible>
      </div>
    ),
    code: `import { CarbonCollapsible, CarbonCollapsibleTrigger, CarbonCollapsibleContent } from './components/carbon/CarbonCollapsible';

export default function Example() {
  return (
    <CarbonCollapsible>
      <CarbonCollapsibleTrigger>
        Show more details
      </CarbonCollapsibleTrigger>
      <CarbonCollapsibleContent>
        <p>This is additional content...</p>
      </CarbonCollapsibleContent>
    </CarbonCollapsible>
  );
}`,
  },
];

// Typography Examples
export const typographyExamples: ComponentVariation[] = [
  {
    name: 'Headings',
    component: (
      <div className="space-y-4 w-full max-w-3xl">
        <CarbonHeading1 className="text-text-01">Heading 1</CarbonHeading1>
        <CarbonHeading2 className="text-text-01">Heading 2</CarbonHeading2>
        <CarbonHeading3 className="text-text-01">Heading 3</CarbonHeading3>
        <CarbonTypography variant="h4" className="text-text-01">Heading 4</CarbonTypography>
        <CarbonTypography variant="h5" className="text-text-01">Heading 5</CarbonTypography>
        <CarbonTypography variant="h6" className="text-text-01">Heading 6</CarbonTypography>
      </div>
    ),
    code: `import { CarbonHeading1, CarbonHeading2, CarbonHeading3, CarbonTypography } from './components/carbon/CarbonTypography';

export default function Example() {
  return (
    <div className="space-y-4">
      <CarbonHeading1>Heading 1</CarbonHeading1>
      <CarbonHeading2>Heading 2</CarbonHeading2>
      <CarbonHeading3>Heading 3</CarbonHeading3>
      <CarbonTypography variant="h4">Heading 4</CarbonTypography>
      <CarbonTypography variant="h5">Heading 5</CarbonTypography>
      <CarbonTypography variant="h6">Heading 6</CarbonTypography>
    </div>
  );
}`,
  },
  {
    name: 'Body Text',
    component: (
      <div className="space-y-4 w-full max-w-3xl">
        <CarbonBodyText className="text-text-01">
          This is body text using the Carbon Design System typography scale. It follows the IBM Design Language principles with proper sizing, weight, and spacing.
        </CarbonBodyText>
        <CarbonCaption className="text-text-02">
          This is caption text, typically used for supporting information or metadata.
        </CarbonCaption>
        <CarbonTypography variant="label" className="text-text-01">
          This is label text
        </CarbonTypography>
        <CarbonTypography variant="helper" className="text-text-02">
          This is helper text for additional context
        </CarbonTypography>
      </div>
    ),
    code: `import { CarbonBodyText, CarbonCaption, CarbonTypography } from './components/carbon/CarbonTypography';

export default function Example() {
  return (
    <div className="space-y-4">
      <CarbonBodyText>
        This is body text using the Carbon Design System...
      </CarbonBodyText>
      <CarbonCaption>
        This is caption text...
      </CarbonCaption>
      <CarbonTypography variant="label">
        This is label text
      </CarbonTypography>
      <CarbonTypography variant="helper">
        This is helper text
      </CarbonTypography>
    </div>
  );
}`,
  },
];
