// This file contains the new component examples that need to be added to examples.tsx
// Copy these exports and append them to the end of examples.tsx

export const accordionExamplesCode = `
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
    code: \`import { CarbonAccordion, CarbonAccordionItem, CarbonAccordionTrigger, CarbonAccordionContent } from './components/carbon/CarbonAccordion';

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
}\`,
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
    code: \`import { CarbonAccordion, CarbonAccordionItem, CarbonAccordionTrigger, CarbonAccordionContent } from './components/carbon/CarbonAccordion';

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
}\`,
  },
];
`;
