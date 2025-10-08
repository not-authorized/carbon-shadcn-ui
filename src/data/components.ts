import { PropDefinition } from '../components/showcase/PropsTable';

export interface ComponentData {
  id: string;
  name: string;
  category: 'basic' | 'data-display' | 'navigation';
  description: string;
  props: PropDefinition[];
  usage: string;
  bestPractices: string[];
}

export const componentsData: ComponentData[] = [
  {
    id: 'button',
    name: 'Button',
    category: 'basic',
    description: 'Buttons are clickable elements that are used to trigger actions. They communicate calls to action to the user and allow users to interact with pages in a variety of ways.',
    props: [
      {
        name: 'variant',
        type: "'primary' | 'secondary' | 'tertiary' | 'ghost' | 'danger'",
        default: "'primary'",
        description: 'The visual style variant of the button',
      },
      {
        name: 'size',
        type: "'sm' | 'md' | 'lg' | 'xl'",
        default: "'md'",
        description: 'The size of the button',
      },
      {
        name: 'icon',
        type: 'React.ReactNode',
        description: 'Optional icon to display in the button',
      },
      {
        name: 'iconPosition',
        type: "'left' | 'right'",
        default: "'left'",
        description: 'Position of the icon relative to the text',
      },
      {
        name: 'disabled',
        type: 'boolean',
        description: 'Whether the button is disabled',
      },
    ],
    usage: `Primary buttons should be used for the principal call to action on the page. Primary buttons should only appear once per screen (not including the application header or in a modal dialog).

Secondary buttons are used for secondary actions on each page. Secondary buttons can be used in conjunction with a primary button or on their own.

Tertiary buttons are used for less prominent actions. Use tertiary buttons for actions that you want to make easy to access but don't want to draw too much attention to.

Ghost buttons are the least pronounced type of button. Use them for low emphasis actions.

Danger buttons have a different visual style to inform users of potentially destructive actions.`,
    bestPractices: [
      'Use clear, concise button labels that describe the action',
      'Keep buttons to a single line of text',
      'Use primary buttons for the main action on a page',
      'Limit primary buttons to one per page section',
      'Use appropriate button sizes for the context',
      'Ensure adequate spacing between multiple buttons',
      'Consider icon placement for improved scannability',
    ],
  },
  {
    id: 'input',
    name: 'Text Input',
    category: 'basic',
    description: 'Text inputs enable users to enter free-form text data. The type of data that the user enters is flexible and can include letters, numbers, or symbols.',
    props: [
      {
        name: 'label',
        type: 'string',
        description: 'Label text for the input field',
      },
      {
        name: 'helperText',
        type: 'string',
        description: 'Helper text displayed below the input',
      },
      {
        name: 'error',
        type: 'boolean',
        description: 'Whether the input is in an error state',
      },
      {
        name: 'errorText',
        type: 'string',
        description: 'Error message to display when in error state',
      },
      {
        name: 'light',
        type: 'boolean',
        description: 'Use the light variant of the input',
      },
    ],
    usage: `Text inputs are used to allow users to enter any combination of letters, numbers, or symbols. Text input fields can span single or multiple lines.

Use helper text to provide instructions to help users understand how to complete the text field or to explain the purpose of the field.

Use error states to alert users of input errors or invalid data. Error messages should be clear, concise, and provide actionable guidance.`,
    bestPractices: [
      'Always provide clear labels for text inputs',
      'Use helper text to provide additional context',
      'Validate user input and provide clear error messages',
      'Use appropriate input types (email, tel, etc.)',
      'Consider using placeholder text sparingly',
      'Ensure inputs are accessible with proper ARIA labels',
      'Group related inputs together',
    ],
  },
  {
    id: 'card',
    name: 'Card',
    category: 'data-display',
    description: 'Cards are a highly flexible component for displaying a wide variety of content, including information, actions, and data visualizations.',
    props: [
      {
        name: 'clickable',
        type: 'boolean',
        description: 'Whether the card is clickable',
      },
      {
        name: 'elevated',
        type: 'boolean',
        description: 'Whether to show an elevated shadow',
      },
    ],
    usage: `Cards contain content and actions about a single subject. They can be used to display a wide variety of content, including data visualizations, images, and text.

Cards are most effective when they provide users with a quick preview of detailed information or allow for quick actions. They should be easy to scan for relevant and actionable information.

Cards can be made clickable to navigate to more detailed information about a subject.`,
    bestPractices: [
      'Keep card content concise and focused on a single topic',
      'Use consistent card sizes within the same context',
      'Provide clear visual hierarchy within cards',
      'Include meaningful actions that relate to the card content',
      'Use cards to break up dense information',
      'Ensure adequate spacing between cards',
      'Make the entire card clickable if it leads to a detail page',
    ],
  },
  {
    id: 'data-table',
    name: 'Data Table',
    category: 'data-display',
    description: 'Data tables are used to organize and display data efficiently. They allow users to scan, analyze, compare, filter, sort, and manipulate information.',
    props: [
      {
        name: 'zebra',
        type: 'boolean',
        description: 'Whether to show alternating row colors',
      },
      {
        name: 'compact',
        type: 'boolean',
        description: 'Whether to use compact row spacing',
      },
    ],
    usage: `Data tables are useful when a collection of data requires vertical and horizontal alignment. They make structured data easy to scan, compare, and analyze.

Zebra striping can be used to improve readability in data-dense tables by helping users track rows more easily.

Use compact tables when space is limited or when displaying large amounts of data.`,
    bestPractices: [
      'Use clear, descriptive column headers',
      'Left-align text and right-align numbers',
      'Include sorting functionality for scannable columns',
      'Provide search and filter capabilities for large datasets',
      'Use zebra striping for improved readability',
      'Ensure tables are responsive on smaller screens',
      'Highlight selected or hovered rows for better interaction',
    ],
  },
  {
    id: 'tabs',
    name: 'Tabs',
    category: 'navigation',
    description: 'Tabs are used to organize related content by allowing the user to navigate between groups of information that appear within the same context.',
    props: [
      {
        name: 'defaultValue',
        type: 'string',
        description: 'The value of the tab that should be active by default',
      },
      {
        name: 'value',
        type: 'string',
        description: 'The controlled value of the active tab',
      },
      {
        name: 'onValueChange',
        type: '(value: string) => void',
        description: 'Callback when the active tab changes',
      },
    ],
    usage: `Tabs organize and allow navigation between groups of content that are related and at the same level of hierarchy.

Tabs are used to reduce cognitive load by organizing related content together and allowing users to navigate between sections without leaving the page.

Content in tab panels should be independent of one another. Users should not need to navigate between tabs to complete a task.`,
    bestPractices: [
      'Use 3-6 tabs maximum for optimal usability',
      'Keep tab labels short and descriptive',
      'Order tabs by importance or logical sequence',
      'Ensure tab content is independent',
      'Show clear visual indication of the active tab',
      'Make tabs keyboard accessible',
      'Avoid nesting tabs within tabs',
    ],
  },
  {
    id: 'breadcrumb',
    name: 'Breadcrumb',
    category: 'navigation',
    description: 'Breadcrumbs show users their current location relative to the information architecture and enable them to quickly navigate to a higher level.',
    props: [
      {
        name: 'separator',
        type: 'React.ReactNode',
        description: 'Custom separator between breadcrumb items',
      },
    ],
    usage: `Breadcrumbs are a secondary navigation pattern that shows hierarchy among content or traces a user's path. They enable users to move quickly up to a parent level or to previous steps.

Breadcrumbs are especially useful in applications with deep hierarchies or complex navigation structures.

The last item in the breadcrumb trail represents the current page and should not be a link.`,
    bestPractices: [
      'Use breadcrumbs for sites with deep hierarchies',
      'Show the full path from home to the current page',
      'Make the current page non-clickable',
      'Keep breadcrumb labels concise',
      'Use appropriate separators (chevrons work well)',
      'Place breadcrumbs near the top of the page',
      'Ensure breadcrumbs are accessible',
    ],
  },
  {
    id: 'pagination',
    name: 'Pagination',
    category: 'navigation',
    description: 'Pagination is used for splitting up content or data into several pages, with a control for navigating to the next or previous page.',
    props: [
      {
        name: 'currentPage',
        type: 'number',
        required: true,
        description: 'The current active page',
      },
      {
        name: 'totalPages',
        type: 'number',
        required: true,
        description: 'The total number of pages',
      },
      {
        name: 'onPageChange',
        type: '(page: number) => void',
        required: true,
        description: 'Callback when the page changes',
      },
      {
        name: 'itemsPerPage',
        type: 'number',
        description: 'Number of items per page',
      },
      {
        name: 'totalItems',
        type: 'number',
        description: 'Total number of items across all pages',
      },
      {
        name: 'onItemsPerPageChange',
        type: '(itemsPerPage: number) => void',
        description: 'Callback when items per page changes',
      },
    ],
    usage: `Pagination is used when there is too much content to display on a single page. It allows users to navigate through content in a structured way.

Use pagination when you have a large dataset that would be overwhelming to display all at once. This helps with page load times and user experience.

Provide options for users to change the number of items displayed per page when appropriate.`,
    bestPractices: [
      'Show the current page number and total pages',
      'Disable previous/next buttons at boundaries',
      'Display total item count when available',
      'Allow users to change items per page',
      'Use clear labels for navigation controls',
      'Maintain user context when changing pages',
      'Ensure keyboard navigation is supported',
    ],
  },
  {
    id: 'select',
    name: 'Select',
    category: 'basic',
    description: 'Select allows users to choose one option from a list. It is used in forms where a user submits data and chooses one option from a list.',
    props: [
      {
        name: 'label',
        type: 'string',
        description: 'Label text for the select field',
      },
      {
        name: 'placeholder',
        type: 'string',
        description: 'Placeholder text shown when no option is selected',
      },
      {
        name: 'helperText',
        type: 'string',
        description: 'Helper text displayed below the select',
      },
      {
        name: 'error',
        type: 'boolean',
        description: 'Whether the select is in an error state',
      },
      {
        name: 'errorText',
        type: 'string',
        description: 'Error message to display when in error state',
      },
      {
        name: 'disabled',
        type: 'boolean',
        description: 'Whether the select is disabled',
      },
      {
        name: 'light',
        type: 'boolean',
        description: 'Use the light variant of the select',
      },
    ],
    usage: `Select is used to pick one option from a list of options. It is typically used in forms where users need to make a single choice from multiple options.

Use select when you have more than 5 options to choose from. For fewer options, consider using radio buttons instead.

Group related options together using SelectGroup to improve scannability and organization.`,
    bestPractices: [
      'Provide a clear label that describes what the user is selecting',
      'Use meaningful placeholder text that describes the type of selection',
      'Order options logically (alphabetically, by frequency, etc.)',
      'Group related options with SelectGroup and labels',
      'Limit the number of options to prevent overwhelming users',
      'Consider using search for very long lists',
      'Provide clear error messages when selection is required',
    ],
  },
  {
    id: 'list',
    name: 'List',
    category: 'data-display',
    description: 'Lists are used to display a collection of related items in a structured format. They can include icons, actions, and support various interaction patterns.',
    props: [
      {
        name: 'variant',
        type: "'default' | 'divided' | 'condensed'",
        default: "'default'",
        description: 'The visual style variant of the list',
      },
      {
        name: 'clickable',
        type: 'boolean',
        description: 'Whether list items are clickable (CarbonListItem prop)',
      },
      {
        name: 'disabled',
        type: 'boolean',
        description: 'Whether the item is disabled (CarbonListItem prop)',
      },
      {
        name: 'active',
        type: 'boolean',
        description: 'Whether the item is in an active state (CarbonListItem prop)',
      },
      {
        name: 'icon',
        type: 'React.ReactNode',
        description: 'Icon to display before the item content (CarbonListItem prop)',
      },
      {
        name: 'actions',
        type: 'React.ReactNode',
        description: 'Actions to display at the end of the item (CarbonListItem prop)',
      },
    ],
    usage: `Lists are effective for displaying collections of similar items such as files, users, settings, or menu options.

Use the divided variant to visually separate items with borders, making it easier to scan through longer lists.

Include icons to provide visual cues about the type of content or status of each item.

Add actions to list items to provide contextual operations that users can perform on individual items.`,
    bestPractices: [
      'Keep list items concise and scannable',
      'Use consistent formatting across all list items',
      'Include icons to aid quick visual identification',
      'Highlight the active or selected item clearly',
      'Use headers to group related list items',
      'Provide hover states for clickable items',
      'Consider virtualization for very long lists',
    ],
  },
  {
    id: 'dropdown-menu',
    name: 'Dropdown Menu',
    category: 'navigation',
    description: 'Dropdown menus display a list of actions or options that users can choose from. They are triggered by a button and can include various item types.',
    props: [
      {
        name: 'variant',
        type: "'default' | 'destructive'",
        default: "'default'",
        description: 'The visual style of menu items (CarbonDropdownMenuItem prop)',
      },
    ],
    usage: `Dropdown menus are used to display a list of actions or options. They are revealed when users interact with a trigger element, such as a button.

Use dropdown menus for:
- Actions related to a specific context or object
- Navigation to different sections
- Settings and preferences
- Filters and sorting options

Organize menu items logically and use separators to group related actions. Use destructive variant for dangerous actions like delete.`,
    bestPractices: [
      'Keep menu items short and action-oriented',
      'Group related items with separators',
      'Place destructive actions at the bottom',
      'Use icons to improve scannability',
      'Provide keyboard shortcuts for common actions',
      'Limit menu depth to avoid deep nesting',
      'Close the menu after an action is selected',
    ],
  },
  {
    id: 'context-menu',
    name: 'Context Menu',
    category: 'navigation',
    description: 'Context menus provide contextual actions for a specific element. They appear when users right-click or long-press on an element.',
    props: [
      {
        name: 'variant',
        type: "'default' | 'destructive'",
        default: "'default'",
        description: 'The visual style of menu items (CarbonContextMenuItem prop)',
      },
    ],
    usage: `Context menus provide quick access to actions that are relevant to a specific element or area. They are triggered by right-clicking (or long-pressing on touch devices).

Context menus should:
- Provide actions specific to the clicked element
- Include the most common actions for that context
- Avoid duplicating actions that are easily accessible elsewhere
- Be discoverable through other means as well (don't rely solely on right-click)

Use keyboard shortcuts to make actions even faster for power users.`,
    bestPractices: [
      'Provide context-specific actions only',
      'Include keyboard shortcuts for efficiency',
      'Place destructive actions separately',
      'Keep the menu concise (5-10 items max)',
      'Match menu items to the clicked element',
      'Ensure actions are also accessible elsewhere',
      'Test on both mouse and touch devices',
    ],
  },
  {
    id: 'accordion',
    name: 'Accordion',
    category: 'data-display',
    description: 'Accordions allow users to expand and collapse sections of content. They are useful for progressive disclosure, allowing users to focus on one section at a time.',
    props: [
      {
        name: 'type',
        type: "'single' | 'multiple'",
        description: 'Whether a single or multiple items can be opened at once',
      },
      {
        name: 'collapsible',
        type: 'boolean',
        description: 'When type is single, allow closing the item by clicking trigger again',
      },
    ],
    usage: `Accordions are vertically stacked lists of headers that reveal or hide associated sections of content.\n\nUse accordions to organize related information and reduce clutter on the page. They are particularly useful for FAQ sections, settings panels, and content-heavy interfaces.\n\nEach accordion item consists of a trigger (the header) and content (the collapsible section).`,
    bestPractices: [
      'Use clear, descriptive headers that indicate the content within',
      'Keep the number of accordion items manageable (typically 5-10)',
      'Ensure important content is not hidden in collapsed sections',
      'Provide visual feedback when items expand or collapse',
      'Consider the initial state - should items be open or closed by default?',
      'Use single type for radio-like behavior, multiple for checkbox-like behavior',
    ],
  },
  {
    id: 'badge',
    name: 'Badge',
    category: 'data-display',
    description: 'Badges are compact elements that represent status, notifications, or counts. They are typically used to draw attention to new or updated content.',
    props: [
      {
        name: 'variant',
        type: "'default' | 'info' | 'success' | 'warning' | 'error' | 'outline'",
        default: "'default'",
        description: 'The visual style of the badge',
      },
      {
        name: 'size',
        type: "'sm' | 'md' | 'lg'",
        default: "'md'",
        description: 'The size of the badge',
      },
    ],
    usage: `Badges are used to highlight new or updated content, display counts, or represent status.\n\nThey should be used sparingly and only when the information is important enough to draw the user's attention.\n\nBadges can be placed next to text, icons, or other UI elements to provide additional context.`,
    bestPractices: [
      'Use color meaningfully - error for critical items, success for positive states',
      'Keep badge text short - ideally single words or numbers',
      'Use badges sparingly to avoid visual clutter',
      'Ensure adequate color contrast for accessibility',
      'Consider using badges for counts, status indicators, or categories',
      'Pair badges with clear labels when needed',
    ],
  },
  {
    id: 'carousel',
    name: 'Carousel',
    category: 'data-display',
    description: 'Carousels present a collection of items in a scrollable, rotating view. They allow users to browse through multiple pieces of content in a confined space.',
    props: [
      {
        name: 'opts',
        type: 'CarouselOptions',
        description: 'Embla carousel options for customization',
      },
      {
        name: 'plugins',
        type: 'CarouselPlugin[]',
        description: 'Embla carousel plugins',
      },
    ],
    usage: `Carousels are useful for displaying multiple images, testimonials, or featured content in a compact space.\n\nThey should be used when you have related content that users might want to browse through, but doesn't all need to be visible at once.\n\nEnsure carousels are keyboard accessible and provide clear navigation controls.`,
    bestPractices: [
      'Always provide previous/next navigation buttons',
      'Consider adding indicators showing current position',
      'Ensure keyboard navigation works properly',
      'Avoid auto-playing carousels unless necessary',
      'Test on touch devices for swipe gestures',
      'Provide alternative ways to access all carousel content',
      'Keep the number of slides reasonable',
    ],
  },
  {
    id: 'checkbox',
    name: 'Checkbox',
    category: 'basic',
    description: 'Checkboxes allow users to select one or more options from a set. They can be used individually or in groups to capture multiple selections.',
    props: [
      {
        name: 'label',
        type: 'string',
        description: 'Label text for the checkbox',
      },
      {
        name: 'helperText',
        type: 'string',
        description: 'Helper text displayed below the checkbox',
      },
      {
        name: 'error',
        type: 'boolean',
        description: 'Whether the checkbox is in an error state',
      },
      {
        name: 'errorText',
        type: 'string',
        description: 'Error message to display',
      },
      {
        name: 'indeterminate',
        type: 'boolean',
        description: 'Whether the checkbox is in an indeterminate state',
      },
    ],
    usage: `Checkboxes are used when users need to make one or more selections from a list of options.\n\nUse checkboxes when multiple selections are allowed. For single selections, use radio buttons instead.\n\nThe indeterminate state is useful for parent checkboxes that control a group of child checkboxes.`,
    bestPractices: [
      'Always provide clear labels for checkboxes',
      'Group related checkboxes together',
      'Use helper text to provide additional context when needed',
      'Ensure checkboxes are large enough to be easily clickable',
      'Use indeterminate state for parent checkboxes appropriately',
      'Provide clear error messages for validation',
      'Make the entire label clickable, not just the checkbox',
    ],
  },
  {
    id: 'collapsible',
    name: 'Collapsible',
    category: 'data-display',
    description: 'Collapsible components allow users to show and hide content sections. They are similar to accordions but typically used for single sections.',
    props: [
      {
        name: 'defaultOpen',
        type: 'boolean',
        description: 'Whether the collapsible is open by default',
      },
      {
        name: 'open',
        type: 'boolean',
        description: 'Controlled open state',
      },
      {
        name: 'onOpenChange',
        type: '(open: boolean) => void',
        description: 'Callback when open state changes',
      },
    ],
    usage: `Collapsibles are used to hide and show content sections, helping to reduce clutter and improve page scannability.\n\nThey work well for optional or advanced settings, additional details, or supplementary information that not all users need to see.\n\nUnlike accordions, collapsibles are typically used for standalone sections rather than groups.`,
    bestPractices: [
      'Use clear trigger text that indicates what will be revealed',
      'Provide visual feedback when expanding/collapsing',
      'Consider the default state - should content be visible or hidden?',
      'Ensure keyboard accessibility',
      'Use for optional content, not critical information',
      'Animate transitions smoothly for better UX',
    ],
  },
  {
    id: 'typography',
    name: 'Typography',
    category: 'basic',
    description: 'Typography components provide consistent text styling following the Carbon Design System type scale. They ensure proper hierarchy and readability across your application.',
    props: [
      {
        name: 'variant',
        type: "'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'body' | 'caption' | 'label' | 'code' | 'helper'",
        default: "'body'",
        description: 'The typography variant to use',
      },
      {
        name: 'as',
        type: "'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'div' | 'label' | 'code'",
        description: 'The HTML element to render as',
      },
    ],
    usage: `Typography components enforce consistent text styling across your application using the Carbon type scale.\n\nUse headings (h1-h6) to establish content hierarchy. Use body text for paragraphs and general content.\n\nCaption and helper text provide supplementary information with appropriate sizing and color.`,
    bestPractices: [
      'Follow heading hierarchy - don\'t skip levels (e.g., h1 to h3)',
      'Use semantic HTML - match variant to element when possible',
      'Limit h1 to one per page for SEO and accessibility',
      'Use body variant for most text content',
      'Use helper text for form guidance and supplementary info',
      'Ensure adequate color contrast for all text',
      'Use the type scale consistently across your app',
    ],
  },
  {
    id: 'combobox',
    name: 'Combobox',
    category: 'basic',
    description: 'A searchable dropdown that combines an input field with a dropdown list. Users can type to filter options or select from the list.',
    props: [
      {
        name: 'options',
        type: 'CarbonComboboxOption[]',
        required: true,
        description: 'Array of options to display in the combobox',
      },
      {
        name: 'value',
        type: 'string',
        description: 'The currently selected value',
      },
      {
        name: 'onValueChange',
        type: '(value: string) => void',
        description: 'Callback when the selected value changes',
      },
      {
        name: 'placeholder',
        type: 'string',
        default: "'Select option...'",
        description: 'Placeholder text shown when no option is selected',
      },
      {
        name: 'searchPlaceholder',
        type: 'string',
        default: "'Search...'",
        description: 'Placeholder text for the search input',
      },
      {
        name: 'label',
        type: 'string',
        description: 'Label text for the combobox',
      },
      {
        name: 'helperText',
        type: 'string',
        description: 'Helper text displayed below the combobox',
      },
      {
        name: 'error',
        type: 'boolean',
        description: 'Whether the combobox is in an error state',
      },
      {
        name: 'errorText',
        type: 'string',
        description: 'Error message to display when in error state',
      },
    ],
    usage: `Comboboxes combine the functionality of a text input and a dropdown, allowing users to either type to search or select from a list of options.

Use comboboxes when you have a large list of options that would benefit from search functionality, or when you want to allow users to quickly find an option by typing.

Unlike standard selects, comboboxes provide better usability for long lists by enabling filtering and keyboard navigation.`,
    bestPractices: [
      'Use for lists with more than 10-15 options',
      'Provide clear labels and placeholders',
      'Enable keyboard navigation for accessibility',
      'Show clear visual feedback when filtering',
      'Consider grouping related options',
      'Provide helpful error messages for validation',
      'Make the search case-insensitive for better UX',
    ],
  },
  {
    id: 'dialog',
    name: 'Dialog',
    category: 'basic',
    description: 'A modal dialog that overlays the main content and requires user interaction before returning to the main workflow.',
    props: [
      {
        name: 'open',
        type: 'boolean',
        description: 'Whether the dialog is open',
      },
      {
        name: 'onOpenChange',
        type: '(open: boolean) => void',
        description: 'Callback when the open state changes',
      },
    ],
    usage: `Dialogs interrupt the user flow to display important content or request user input. They appear on top of the main content and block interaction with the underlying page.

Use dialogs for important information that requires immediate attention or for actions that need user confirmation before proceeding.

Dialogs should be dismissible and have clear actions for the user to take.`,
    bestPractices: [
      'Use dialogs sparingly - they interrupt the user flow',
      'Provide clear, concise titles and descriptions',
      'Include obvious ways to close the dialog',
      'Make the primary action clear',
      'Ensure keyboard accessibility (Esc to close)',
      'Keep content focused on a single task',
      'Avoid opening dialogs from within dialogs',
    ],
  },
  {
    id: 'alert-dialog',
    name: 'Alert Dialog',
    category: 'basic',
    description: 'A modal dialog that interrupts the user with important content and requires a decision before continuing.',
    props: [
      {
        name: 'open',
        type: 'boolean',
        description: 'Whether the alert dialog is open',
      },
      {
        name: 'onOpenChange',
        type: '(open: boolean) => void',
        description: 'Callback when the open state changes',
      },
    ],
    usage: `Alert dialogs are used for critical confirmations that require explicit user acknowledgment before proceeding. Unlike regular dialogs, they typically cannot be dismissed by clicking outside.

Use alert dialogs for destructive actions (like deletions), important warnings, or when you need explicit user confirmation.

Always provide both a cancel and confirm action to give users control.`,
    bestPractices: [
      'Use for destructive or irreversible actions',
      'Write clear, descriptive titles that indicate the action',
      'Explain the consequences of the action',
      'Always provide a cancel option',
      'Use contrasting button styles for primary/secondary actions',
      'Keep messaging concise and action-oriented',
      'Avoid using for non-critical information',
    ],
  },
  {
    id: 'drawer',
    name: 'Drawer',
    category: 'navigation',
    description: 'A panel that slides in from the edge of the screen, typically used for navigation or displaying supplementary content.',
    props: [
      {
        name: 'open',
        type: 'boolean',
        description: 'Whether the drawer is open',
      },
      {
        name: 'onOpenChange',
        type: '(open: boolean) => void',
        description: 'Callback when the open state changes',
      },
      {
        name: 'direction',
        type: "'top' | 'bottom' | 'left' | 'right'",
        default: "'bottom'",
        description: 'The side from which the drawer slides in',
      },
    ],
    usage: `Drawers slide in from the edge of the viewport and overlay the main content. They are commonly used for mobile navigation, filters, or displaying additional information.

Use drawers when you need to show content that supplements the main view without navigating away from the current page.

Drawers are particularly useful on mobile devices where screen space is limited.`,
    bestPractices: [
      'Use for supplementary content or navigation',
      'Keep content focused and scannable',
      'Provide a clear way to close the drawer',
      'Consider the appropriate slide direction',
      'Use on mobile for navigation menus',
      'Avoid placing critical content only in drawers',
      'Test on different screen sizes',
    ],
  },
  {
    id: 'hover-card',
    name: 'Hover Card',
    category: 'data-display',
    description: 'Displays rich content in a popup when hovering over or focusing on a trigger element, useful for previewing information.',
    props: [
      {
        name: 'open',
        type: 'boolean',
        description: 'Whether the hover card is open',
      },
      {
        name: 'onOpenChange',
        type: '(open: boolean) => void',
        description: 'Callback when the open state changes',
      },
      {
        name: 'openDelay',
        type: 'number',
        default: '200',
        description: 'Delay in milliseconds before showing',
      },
      {
        name: 'closeDelay',
        type: 'number',
        default: '300',
        description: 'Delay in milliseconds before hiding',
      },
    ],
    usage: `Hover cards display additional context or preview information when users hover over or focus on an element. They are commonly used for user profiles, link previews, or detailed information.

Use hover cards to provide supplementary information without cluttering the interface or requiring clicks.

Ensure content is useful but not critical, as hover interactions may not be available on touch devices.`,
    bestPractices: [
      'Use for supplementary, non-critical information',
      'Keep content concise and scannable',
      'Ensure keyboard accessibility',
      'Set appropriate open/close delays',
      'Provide alternative access on touch devices',
      'Avoid nesting interactive elements',
      'Use for previews and additional context',
    ],
  },
  {
    id: 'popover',
    name: 'Popover',
    category: 'data-display',
    description: 'Displays rich content in a portal, triggered by a button. Useful for menus, forms, or displaying additional information.',
    props: [
      {
        name: 'open',
        type: 'boolean',
        description: 'Whether the popover is open',
      },
      {
        name: 'onOpenChange',
        type: '(open: boolean) => void',
        description: 'Callback when the open state changes',
      },
    ],
    usage: `Popovers display contextual content in a non-modal overlay. Unlike tooltips, they can contain interactive elements and remain open until explicitly dismissed.

Use popovers for date pickers, color pickers, small forms, or any interactive content that relates to a specific trigger element.

Popovers are more lightweight than dialogs and don't block the rest of the page.`,
    bestPractices: [
      'Use for contextual interactive content',
      'Keep content focused and relevant',
      'Position appropriately relative to trigger',
      'Provide a clear way to close',
      'Ensure keyboard accessibility',
      'Avoid using for critical actions',
      'Test positioning on small screens',
    ],
  },
  {
    id: 'sheet',
    name: 'Sheet',
    category: 'navigation',
    description: 'A large panel that slides in from the side of the screen, typically used for detailed content or settings.',
    props: [
      {
        name: 'open',
        type: 'boolean',
        description: 'Whether the sheet is open',
      },
      {
        name: 'onOpenChange',
        type: '(open: boolean) => void',
        description: 'Callback when the open state changes',
      },
    ],
    usage: `Sheets extend the Dialog component to display content that complements the main content. They slide in from the side and can contain forms, settings, or detailed information.

Use sheets for settings panels, detailed views, or any content that benefits from more space than a dialog provides.

Sheets are particularly effective for responsive designs where mobile and desktop experiences differ.`,
    bestPractices: [
      'Use for settings, filters, or detailed views',
      'Organize content with clear sections',
      'Provide header and footer for context',
      'Include clear close actions',
      'Consider the appropriate side (typically right)',
      'Use for content that benefits from more space',
      'Ensure smooth animations',
    ],
  },
  {
    id: 'skeleton',
    name: 'Skeleton',
    category: 'data-display',
    description: 'Placeholder components that indicate content is loading, providing visual feedback during data fetching.',
    props: [
      {
        name: 'variant',
        type: "'text' | 'rect' | 'circle'",
        default: "'rect'",
        description: 'The shape variant of the skeleton',
      },
      {
        name: 'width',
        type: 'string | number',
        description: 'Custom width of the skeleton',
      },
      {
        name: 'height',
        type: 'string | number',
        description: 'Custom height of the skeleton',
      },
    ],
    usage: `Skeletons are loading placeholders that mimic the layout and structure of the content being loaded. They provide better perceived performance than traditional loading spinners.

Use skeletons when loading content that has a predictable structure. They help reduce user frustration by showing that content is coming.

Match the skeleton shape and size to the actual content for the best user experience.`,
    bestPractices: [
      'Match skeleton layout to actual content',
      'Use for predictable content structures',
      'Animate skeletons to indicate loading',
      'Avoid using for very short loading times',
      'Combine with progressive loading',
      'Use pre-built skeleton components for common patterns',
      'Test with slow network conditions',
    ],
  },
  {
    id: 'toast',
    name: 'Toast',
    category: 'data-display',
    description: 'Brief, temporary notifications that appear to provide feedback about an operation. Also known as snackbars.',
    props: [
      {
        name: 'position',
        type: "'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right'",
        default: "'bottom-right'",
        description: 'Position of toast notifications',
      },
      {
        name: 'expand',
        type: 'boolean',
        default: 'false',
        description: 'Whether to expand stacked toasts on hover',
      },
      {
        name: 'closeButton',
        type: 'boolean',
        default: 'true',
        description: 'Whether to show close button',
      },
    ],
    usage: `Toasts are temporary notifications that appear to inform users about the result of an action. They automatically dismiss after a few seconds.

Use toasts for non-critical feedback like successful saves, error messages, or informational updates that don't require immediate action.

Place the CarbonToaster component once in your app and use the toast functions to trigger notifications.`,
    bestPractices: [
      'Use for non-critical notifications',
      'Keep messages short and actionable',
      'Auto-dismiss after appropriate time',
      'Use appropriate variants (success, error, etc.)',
      'Avoid stacking too many toasts',
      'Provide action buttons when relevant',
      'Position consistently in your app',
    ],
  },
  {
    id: 'tooltip',
    name: 'Tooltip',
    category: 'data-display',
    description: 'Brief, contextual hints that appear when hovering over or focusing on an element, providing additional information.',
    props: [
      {
        name: 'content',
        type: 'React.ReactNode',
        required: true,
        description: 'The content to display in the tooltip',
      },
      {
        name: 'side',
        type: "'top' | 'right' | 'bottom' | 'left'",
        default: "'top'",
        description: 'The side on which to show the tooltip',
      },
      {
        name: 'align',
        type: "'start' | 'center' | 'end'",
        default: "'center'",
        description: 'Alignment of the tooltip',
      },
      {
        name: 'delayDuration',
        type: 'number',
        default: '200',
        description: 'Delay in milliseconds before showing',
      },
    ],
    usage: `Tooltips provide brief, contextual information about an element when users hover over or focus on it. They should contain concise, helpful text.

Use tooltips to explain the purpose of icons, provide additional context, or clarify truncated text. Keep tooltip content brief and descriptive.

Tooltips are purely informational and should not contain interactive elements.`,
    bestPractices: [
      'Keep text brief (1-2 short sentences max)',
      'Use for icons and unclear UI elements',
      'Avoid using for critical information',
      'Ensure keyboard accessibility',
      'Position appropriately to avoid covering content',
      'Use consistent delay timing',
      'Avoid interactive elements in tooltips',
    ],
  },
  {
    id: 'calendar',
    name: 'Calendar',
    category: 'basic',
    description: 'Calendar component for date selection with support for single, multiple, and range selection modes.',
    props: [
      {
        name: 'selected',
        type: 'Date | Date[] | DateRange',
        description: 'The selected date(s)',
      },
      {
        name: 'onSelect',
        type: '(date: Date | undefined) => void',
        description: 'Callback when a date is selected',
      },
      {
        name: 'mode',
        type: "'single' | 'multiple' | 'range'",
        default: "'single'",
        description: 'Selection mode for the calendar',
      },
      {
        name: 'disabled',
        type: 'boolean',
        description: 'Whether the calendar is disabled',
      },
    ],
    usage: `The calendar component allows users to select dates in a visual calendar interface. It supports multiple selection modes: single date, multiple dates, or date ranges.

Use calendars when users need to select dates as part of a form or workflow. They provide better user experience than manual date entry for most scenarios.

Calendar components follow Carbon Design System styling with proper color tokens and spacing.`,
    bestPractices: [
      'Use single mode for most date selection scenarios',
      'Use range mode for date range pickers (start/end dates)',
      'Clearly indicate disabled dates',
      'Consider the initial view (current month vs. selected date)',
      'Provide clear visual feedback for selected dates',
      'Ensure keyboard navigation works properly',
      'Test with different locales and date formats',
    ],
  },
  {
    id: 'date-picker',
    name: 'Date Picker',
    category: 'basic',
    description: 'Date picker combines an input field with a calendar popup, allowing users to type or select a date.',
    props: [
      {
        name: 'label',
        type: 'string',
        description: 'Label text for the date picker',
      },
      {
        name: 'helperText',
        type: 'string',
        description: 'Helper text displayed below the input',
      },
      {
        name: 'error',
        type: 'boolean',
        description: 'Whether the date picker is in an error state',
      },
      {
        name: 'errorText',
        type: 'string',
        description: 'Error message to display',
      },
      {
        name: 'value',
        type: 'Date',
        description: 'The selected date value',
      },
      {
        name: 'onChange',
        type: '(date: Date | undefined) => void',
        description: 'Callback when the date changes',
      },
      {
        name: 'placeholder',
        type: 'string',
        description: 'Placeholder text for the input',
      },
      {
        name: 'disabled',
        type: 'boolean',
        description: 'Whether the date picker is disabled',
      },
      {
        name: 'light',
        type: 'boolean',
        description: 'Use the light variant',
      },
    ],
    usage: `Date pickers combine text input with calendar selection, providing flexibility for users to either type or select dates visually.

Use date pickers in forms where users need to specify a date. They work well for both recent and future dates.

Date pickers include validation states and helper text to guide users toward correct input.`,
    bestPractices: [
      'Always provide a clear label',
      'Use helper text to indicate expected format',
      'Validate date input and show clear error messages',
      'Consider min/max date restrictions',
      'Format dates according to user locale',
      'Allow both typing and calendar selection',
      'Ensure the calendar popup is properly positioned',
    ],
  },
  {
    id: 'empty',
    name: 'Empty State',
    category: 'data-display',
    description: 'Empty state component displays a message when there is no content to show, optionally with an icon and call-to-action.',
    props: [
      {
        name: 'icon',
        type: 'React.ReactNode',
        description: 'Icon to display in the empty state',
      },
      {
        name: 'title',
        type: 'string',
        default: "'No data'",
        description: 'Title text for the empty state',
      },
      {
        name: 'description',
        type: 'string',
        description: 'Description text providing more context',
      },
      {
        name: 'action',
        type: 'React.ReactNode',
        description: 'Call-to-action button or element',
      },
      {
        name: 'size',
        type: "'sm' | 'md' | 'lg'",
        default: "'md'",
        description: 'Size of the empty state',
      },
    ],
    usage: `Empty states communicate that no content is available and help users understand why. They can include helpful guidance or actions to populate the area.

Use empty states for lists, search results, or any container that might be empty. Provide context about why it's empty and what users can do.

Include a relevant icon and clear call-to-action when appropriate to guide users toward populating the space.`,
    bestPractices: [
      'Use clear, friendly language to explain the empty state',
      'Include relevant icons that match the content type',
      'Provide actionable next steps when possible',
      'Keep the message concise and helpful',
      'Match the empty state size to the container',
      'Use positive, encouraging language',
      'Distinguish between "no data yet" and "no results found"',
    ],
  },
  {
    id: 'resizable',
    name: 'Resizable',
    category: 'data-display',
    description: 'Resizable panels allow users to adjust the size of content areas by dragging handles between panels.',
    props: [
      {
        name: 'direction',
        type: "'horizontal' | 'vertical'",
        description: 'Direction of panel arrangement',
      },
      {
        name: 'defaultSize',
        type: 'number',
        description: 'Default size percentage of a panel',
      },
      {
        name: 'minSize',
        type: 'number',
        description: 'Minimum size percentage',
      },
      {
        name: 'maxSize',
        type: 'number',
        description: 'Maximum size percentage',
      },
    ],
    usage: `Resizable panels give users control over layout by allowing them to adjust panel sizes. Common in code editors, file explorers, and multi-pane interfaces.

Use resizable panels when different users need different amounts of space for various content areas, or when content needs vary during different tasks.

Panels maintain their sizes during the session and can be configured with minimum and maximum constraints.`,
    bestPractices: [
      'Set sensible default sizes for panels',
      'Define minimum sizes to prevent panels from becoming unusable',
      'Provide clear visual handles for dragging',
      'Consider persisting panel sizes in user preferences',
      'Test with different content amounts',
      'Ensure handles are accessible via keyboard',
      'Use appropriate direction (horizontal/vertical)',
    ],
  },
  {
    id: 'separator',
    name: 'Separator',
    category: 'basic',
    description: 'Separators visually divide content into sections, helping to organize and structure information on the page.',
    props: [
      {
        name: 'orientation',
        type: "'horizontal' | 'vertical'",
        default: "'horizontal'",
        description: 'Orientation of the separator',
      },
      {
        name: 'decorative',
        type: 'boolean',
        default: 'true',
        description: 'Whether the separator is purely decorative',
      },
      {
        name: 'variant',
        type: "'subtle' | 'strong'",
        default: "'subtle'",
        description: 'Visual weight of the separator',
      },
    ],
    usage: `Separators help organize content by creating visual divisions between sections. They can be horizontal or vertical depending on layout needs.

Use separators to create clear boundaries between different content areas, improving scannability and visual hierarchy.

The subtle variant is appropriate for most uses, while the strong variant can emphasize major section divisions.`,
    bestPractices: [
      'Use sparingly to avoid visual clutter',
      'Match separator orientation to content flow',
      'Use subtle variant for most separations',
      'Use strong variant for major section breaks',
      'Ensure adequate spacing around separators',
      'Consider using whitespace instead for subtle divisions',
      'Maintain consistent separator usage across the app',
    ],
  },
  {
    id: 'slider',
    name: 'Slider',
    category: 'basic',
    description: 'Sliders allow users to select a value from a continuous or discrete range by dragging a handle along a track.',
    props: [
      {
        name: 'label',
        type: 'string',
        description: 'Label text for the slider',
      },
      {
        name: 'helperText',
        type: 'string',
        description: 'Helper text displayed below the slider',
      },
      {
        name: 'value',
        type: 'number[]',
        description: 'Current slider value(s)',
      },
      {
        name: 'defaultValue',
        type: 'number[]',
        default: '[50]',
        description: 'Default slider value',
      },
      {
        name: 'min',
        type: 'number',
        default: '0',
        description: 'Minimum value',
      },
      {
        name: 'max',
        type: 'number',
        default: '100',
        description: 'Maximum value',
      },
      {
        name: 'step',
        type: 'number',
        default: '1',
        description: 'Step increment',
      },
      {
        name: 'onValueChange',
        type: '(value: number[]) => void',
        description: 'Callback when value changes',
      },
      {
        name: 'disabled',
        type: 'boolean',
        description: 'Whether the slider is disabled',
      },
      {
        name: 'showValue',
        type: 'boolean',
        description: 'Whether to display the current value',
      },
    ],
    usage: `Sliders are ideal for settings and adjustments where users need to select from a range of values. They provide visual feedback about the current value and available range.

Use sliders for volume controls, brightness, zoom levels, or any numeric input where the relative position matters more than the exact value.

Provide clear labels and consider showing the current value to help users make precise selections.`,
    bestPractices: [
      'Always provide a label describing what is being adjusted',
      'Show the current value when precision matters',
      'Set appropriate min, max, and step values',
      'Use helper text to provide context or units',
      'Ensure the slider handle is large enough to grab',
      'Provide keyboard controls for accessibility',
      'Consider providing input fields for precise values',
    ],
  },
  {
    id: 'spinner',
    name: 'Spinner',
    category: 'data-display',
    description: 'Loading spinners indicate that content is being loaded or an operation is in progress.',
    props: [
      {
        name: 'size',
        type: "'sm' | 'md' | 'lg' | 'xl'",
        default: "'md'",
        description: 'Size of the spinner',
      },
      {
        name: 'label',
        type: 'string',
        description: 'Accessible label for the spinner',
      },
    ],
    usage: `Spinners provide visual feedback that an operation is in progress. They are useful when content is loading or processing is happening.

Use spinners for short waits (less than 10 seconds). For longer operations, consider progress indicators or skeleton screens.

Always include an accessible label to inform screen reader users about what is loading.`,
    bestPractices: [
      'Use for operations that take 1-10 seconds',
      'Provide context about what is loading',
      'Use appropriate size for the container',
      'Combine with loading text when helpful',
      'Use skeleton screens for predictable content',
      'Avoid multiple spinners on one page',
      'Ensure spinner is centered in its container',
    ],
  },
  {
    id: 'switch',
    name: 'Switch',
    category: 'basic',
    description: 'Switches toggle between two states, typically on/off. They provide immediate feedback and are used for settings and preferences.',
    props: [
      {
        name: 'label',
        type: 'string',
        description: 'Label text for the switch',
      },
      {
        name: 'helperText',
        type: 'string',
        description: 'Helper text providing additional context',
      },
      {
        name: 'checked',
        type: 'boolean',
        description: 'Whether the switch is checked',
      },
      {
        name: 'onCheckedChange',
        type: '(checked: boolean) => void',
        description: 'Callback when the checked state changes',
      },
      {
        name: 'disabled',
        type: 'boolean',
        description: 'Whether the switch is disabled',
      },
      {
        name: 'size',
        type: "'sm' | 'md'",
        default: "'md'",
        description: 'Size of the switch',
      },
    ],
    usage: `Switches are used for binary settings that take effect immediately. Unlike checkboxes, switches don't require a submit action.

Use switches for settings and preferences where the change takes effect immediately, like enabling/disabling features.

Provide clear labels that describe what the switch controls. The label should make sense for both on and off states.`,
    bestPractices: [
      'Use for settings that take effect immediately',
      'Provide clear labels describing the setting',
      'Use helper text to explain what the switch does',
      'Show the current state clearly',
      'Use checkboxes for items that require submission',
      'Group related switches together',
      'Ensure switches are large enough to interact with easily',
    ],
  },
  {
    id: 'textarea',
    name: 'Textarea',
    category: 'basic',
    description: 'Textarea allows users to enter multi-line text input, useful for comments, descriptions, and longer form content.',
    props: [
      {
        name: 'label',
        type: 'string',
        description: 'Label text for the textarea',
      },
      {
        name: 'helperText',
        type: 'string',
        description: 'Helper text displayed below the textarea',
      },
      {
        name: 'error',
        type: 'boolean',
        description: 'Whether the textarea is in an error state',
      },
      {
        name: 'errorText',
        type: 'string',
        description: 'Error message to display',
      },
      {
        name: 'placeholder',
        type: 'string',
        description: 'Placeholder text',
      },
      {
        name: 'value',
        type: 'string',
        description: 'Current textarea value',
      },
      {
        name: 'onChange',
        type: '(e: React.ChangeEvent<HTMLTextAreaElement>) => void',
        description: 'Callback when the value changes',
      },
      {
        name: 'disabled',
        type: 'boolean',
        description: 'Whether the textarea is disabled',
      },
      {
        name: 'light',
        type: 'boolean',
        description: 'Use the light variant',
      },
      {
        name: 'rows',
        type: 'number',
        default: '4',
        description: 'Number of visible text rows',
      },
      {
        name: 'maxLength',
        type: 'number',
        description: 'Maximum character length',
      },
      {
        name: 'showCount',
        type: 'boolean',
        description: 'Whether to show character count',
      },
    ],
    usage: `Textareas enable users to enter longer text content across multiple lines. They are commonly used for comments, descriptions, messages, and other free-form text.

Use textareas when you expect users to enter more than one line of text. For single-line input, use a standard text input instead.

Provide character limits and counters when there are restrictions on input length.`,
    bestPractices: [
      'Always provide a clear label',
      'Use helper text to indicate expected content',
      'Set appropriate row height for expected content',
      'Show character count for limited-length inputs',
      'Validate input and provide clear error messages',
      'Use placeholder text sparingly and appropriately',
      'Ensure textarea can be resized or set fixed height',
    ],
  },
  {
    id: 'radio-group',
    name: 'Radio Group',
    category: 'basic',
    description: 'Radio groups allow users to select a single option from a set of mutually exclusive choices.',
    props: [
      {
        name: 'label',
        type: 'string',
        description: 'Label text for the radio group',
      },
      {
        name: 'helperText',
        type: 'string',
        description: 'Helper text displayed below the group',
      },
      {
        name: 'error',
        type: 'boolean',
        description: 'Whether the radio group is in an error state',
      },
      {
        name: 'errorText',
        type: 'string',
        description: 'Error message to display',
      },
      {
        name: 'options',
        type: 'CarbonRadioOption[]',
        required: true,
        description: 'Array of radio options',
      },
      {
        name: 'orientation',
        type: "'vertical' | 'horizontal'",
        default: "'vertical'",
        description: 'Layout direction of radio options',
      },
      {
        name: 'value',
        type: 'string',
        description: 'Currently selected value',
      },
      {
        name: 'onValueChange',
        type: '(value: string) => void',
        description: 'Callback when selection changes',
      },
    ],
    usage: `Radio groups are used when users need to select exactly one option from a list of mutually exclusive choices.

Use radio groups when you have 2-5 options to choose from. For more options, consider using a select dropdown instead.

Each radio option can include helper text to provide additional context about the choice.`,
    bestPractices: [
      'Use for mutually exclusive selections only',
      'Provide clear, concise labels for each option',
      'Include helper text for options that need explanation',
      'Keep the number of options between 2-5',
      'Use vertical layout for better scannability',
      'Always have one option selected by default when appropriate',
      'Group related radio buttons together',
    ],
  },
  {
    id: 'toggle',
    name: 'Toggle',
    category: 'basic',
    description: 'Toggle buttons allow users to switch between two states, typically used in toolbars or formatting controls.',
    props: [
      {
        name: 'variant',
        type: "'default' | 'outline'",
        default: "'default'",
        description: 'Visual style variant',
      },
      {
        name: 'size',
        type: "'sm' | 'md' | 'lg'",
        default: "'md'",
        description: 'Size of the toggle button',
      },
      {
        name: 'pressed',
        type: 'boolean',
        description: 'Whether the toggle is pressed/active',
      },
      {
        name: 'onPressedChange',
        type: '(pressed: boolean) => void',
        description: 'Callback when pressed state changes',
      },
      {
        name: 'disabled',
        type: 'boolean',
        description: 'Whether the toggle is disabled',
      },
    ],
    usage: `Toggle buttons are used for actions that can be turned on or off, like text formatting (bold, italic) or view options.

Unlike switches, toggles are typically used for temporary states or formatting options rather than persistent settings.

Toggle buttons should clearly indicate their on/off state through visual styling.`,
    bestPractices: [
      'Use for formatting and view options',
      'Provide clear visual feedback for active state',
      'Use icons that clearly represent the action',
      'Include aria-label for accessibility',
      'Group related toggles together using Toggle Group',
      'Keep toggle actions independent or use Toggle Group for related options',
      'Ensure adequate size for touch targets',
    ],
  },
  {
    id: 'toggle-group',
    name: 'Toggle Group',
    category: 'basic',
    description: 'Toggle groups combine multiple toggle buttons, allowing single or multiple selections within a related set of options.',
    props: [
      {
        name: 'type',
        type: "'single' | 'multiple'",
        required: true,
        description: 'Selection mode - single or multiple',
      },
      {
        name: 'label',
        type: 'string',
        description: 'Label text for the toggle group',
      },
      {
        name: 'helperText',
        type: 'string',
        description: 'Helper text displayed below the group',
      },
      {
        name: 'size',
        type: "'sm' | 'md' | 'lg'",
        default: "'md'",
        description: 'Size of toggle buttons',
      },
      {
        name: 'value',
        type: 'string | string[]',
        description: 'Current value(s) - string for single, array for multiple',
      },
      {
        name: 'onValueChange',
        type: '(value: string | string[]) => void',
        description: 'Callback when selection changes',
      },
      {
        name: 'disabled',
        type: 'boolean',
        description: 'Whether the entire group is disabled',
      },
    ],
    usage: `Toggle groups organize related toggle buttons together, making it clear that they belong to the same category of options.

Use single type for mutually exclusive options (like text alignment). Use multiple type when users can select multiple options simultaneously (like text formatting).

Toggle groups are commonly used in toolbars, editors, and control panels.`,
    bestPractices: [
      'Use for related formatting or view options',
      'Limit the number of items to 3-5 for usability',
      'Use single type for mutually exclusive choices',
      'Use multiple type for independent formatting options',
      'Provide clear visual separation between groups',
      'Use icons for compact display when appropriate',
      'Ensure all items have the same visual weight',
    ],
  },
  {
    id: 'input-group',
    name: 'Input Group',
    category: 'basic',
    description: 'Input groups extend text inputs with prefix or suffix elements like icons, text, or buttons to provide additional context.',
    props: [
      {
        name: 'label',
        type: 'string',
        description: 'Label text for the input',
      },
      {
        name: 'helperText',
        type: 'string',
        description: 'Helper text displayed below the input',
      },
      {
        name: 'error',
        type: 'boolean',
        description: 'Whether the input is in an error state',
      },
      {
        name: 'errorText',
        type: 'string',
        description: 'Error message to display',
      },
      {
        name: 'prefix',
        type: 'React.ReactNode',
        description: 'Content to display before the input',
      },
      {
        name: 'suffix',
        type: 'React.ReactNode',
        description: 'Content to display after the input',
      },
      {
        name: 'light',
        type: 'boolean',
        description: 'Use the light variant',
      },
      {
        name: 'disabled',
        type: 'boolean',
        description: 'Whether the input is disabled',
      },
    ],
    usage: `Input groups enhance standard text inputs by adding contextual elements like icons, currency symbols, or domain extensions.

Use prefix elements to indicate the type of input (e.g., search icon, currency symbol). Use suffix elements to show units or domain extensions.

Input groups help users understand the expected format or purpose of the input field.`,
    bestPractices: [
      'Use prefixes to indicate input type or context',
      'Use suffixes for units, domains, or additional info',
      'Keep prefix/suffix content concise and clear',
      'Use icons for better visual communication',
      'Ensure adequate padding for readability',
      'Match the visual weight of prefix/suffix to the input',
      'Test with different content lengths',
    ],
  },
  {
    id: 'scroll-area',
    name: 'Scroll Area',
    category: 'data-display',
    description: 'Scroll area provides custom scrollbars for content overflow. It ensures consistent scrolling behavior across different browsers and platforms.',
    props: [
      {
        name: 'orientation',
        type: "'vertical' | 'horizontal' | 'both'",
        default: "'vertical'",
        description: 'The orientation of the scroll area',
      },
      {
        name: 'className',
        type: 'string',
        description: 'Additional CSS classes',
      },
      {
        name: 'children',
        type: 'React.ReactNode',
        description: 'Content to be scrolled',
      },
    ],
    usage: `Scroll areas are used when you need custom-styled scrollbars or want to control the scrolling behavior of content that overflows its container.

Use scroll areas for content-heavy interfaces like file browsers, code editors, or lists with many items.

Always ensure the scroll area has a defined height or width to enable scrolling. Consider the content length and user experience when choosing between vertical and horizontal scrolling.`,
    bestPractices: [
      'Set explicit dimensions on the scroll area',
      'Use for content that naturally overflows',
      'Provide visual feedback for scrollable content',
      'Consider virtual scrolling for very long lists',
      'Test on different devices and browsers',
      'Ensure keyboard navigation works correctly',
      'Provide sufficient contrast for scrollbars',
    ],
  },
  {
    id: 'navigation-menu',
    name: 'Navigation Menu',
    category: 'navigation',
    description: 'Navigation menu provides a structured way to organize navigation links with dropdown menus. Perfect for website headers and application navigation.',
    props: [
      {
        name: 'className',
        type: 'string',
        description: 'Additional CSS classes',
      },
      {
        name: 'children',
        type: 'React.ReactNode',
        description: 'Navigation menu items',
      },
    ],
    usage: `Navigation menus are typically used in website headers or application sidebars to provide hierarchical navigation. They support dropdown content for organizing links into logical groups.

Use navigation menus when you have multiple top-level categories with subcategories or related links.

Keep the menu structure shallow (2-3 levels maximum) and ensure labels are clear and concise. The menu should be keyboard accessible and work well on both desktop and mobile devices.`,
    bestPractices: [
      'Keep navigation hierarchy shallow',
      'Use clear and concise labels',
      'Ensure keyboard accessibility',
      'Provide visual feedback for active items',
      'Test on mobile and touch devices',
      'Consider mega menus for complex navigation',
      'Include skip navigation links for accessibility',
      'Maintain consistent navigation across pages',
    ],
  },
  {
    id: 'menubar',
    name: 'Menubar',
    category: 'navigation',
    description: 'Menubar provides a desktop-style application menu with dropdowns. Commonly used for file menus, edit menus, and other application-level actions.',
    props: [
      {
        name: 'className',
        type: 'string',
        description: 'Additional CSS classes',
      },
      {
        name: 'children',
        type: 'React.ReactNode',
        description: 'Menubar menus',
      },
    ],
    usage: `Menubars are used in desktop-style applications to provide access to common actions and commands. They typically contain menus like File, Edit, View, and Help.

Use menubars when building desktop-style web applications or when you need to organize many actions in a familiar, hierarchical structure.

Include keyboard shortcuts for common actions and ensure the menubar is accessible via keyboard navigation. Group related actions together and use separators to organize menu items.`,
    bestPractices: [
      'Follow platform conventions (File, Edit, View, etc.)',
      'Include keyboard shortcuts for common actions',
      'Use separators to group related items',
      'Show checkmarks for toggleable settings',
      'Disable unavailable actions instead of hiding them',
      'Keep menu labels short and action-oriented',
      'Provide visual feedback for active menu',
      'Test keyboard navigation thoroughly',
    ],
  },
  {
    id: 'sidebar',
    name: 'Sidebar',
    category: 'navigation',
    description: 'Sidebar provides a collapsible navigation panel for applications. It includes support for headers, footers, groups, and hierarchical menus.',
    props: [
      {
        name: 'className',
        type: 'string',
        description: 'Additional CSS classes',
      },
      {
        name: 'children',
        type: 'React.ReactNode',
        description: 'Sidebar content',
      },
      {
        name: 'side',
        type: "'left' | 'right'",
        default: "'left'",
        description: 'Side of the screen where sidebar appears',
      },
      {
        name: 'variant',
        type: "'sidebar' | 'floating' | 'inset'",
        default: "'sidebar'",
        description: 'Visual style of the sidebar',
      },
      {
        name: 'collapsible',
        type: "'offcanvas' | 'icon' | 'none'",
        default: "'offcanvas'",
        description: 'Collapsible behavior',
      },
    ],
    usage: `Sidebars provide primary navigation for web applications. They can be persistent, collapsible, or slide in from the side based on user interaction.

Use sidebars for application-level navigation where you have multiple main sections or features. They work well for dashboards, admin panels, and complex applications.

Organize navigation items into logical groups and consider providing a collapsed state with icons only for more screen space. Ensure the sidebar is accessible on mobile devices, typically by making it slide in/out.`,
    bestPractices: [
      'Group related navigation items together',
      'Highlight the current page or section',
      'Provide icon-only collapsed state',
      'Make it responsive for mobile devices',
      'Include search for large navigation structures',
      'Show user context (account, settings)',
      'Use consistent icon placement',
      'Support keyboard navigation',
      'Consider persistent vs. temporary sidebars',
    ],
  },
];

export const categories = [
  { id: 'basic', name: 'Basic Components', description: 'Fundamental UI elements for user interactions' },
  { id: 'data-display', name: 'Data Display', description: 'Components for displaying and organizing data' },
  { id: 'navigation', name: 'Navigation', description: 'Components for navigating through content and pages' },
];
