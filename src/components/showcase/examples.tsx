import React from 'react';
import { Plus, ArrowRight, Trash2, Settings, User, Mail, LogOut, ChevronRight, FileText, Image, Video, Download, Bell } from 'lucide-react';
import { CarbonButton } from '../carbon/CarbonButton';
import { CarbonInput } from '../carbon/CarbonInput';
import { 
  CarbonCard, 
  CarbonCardHeader, 
  CarbonCardTitle, 
  CarbonCardDescription,
  CarbonCardContent,
  CarbonCardActions 
} from '../carbon/CarbonCard';
import {
  CarbonDataTable,
  CarbonDataTableHeader,
  CarbonDataTableBody,
  CarbonDataTableRow,
  CarbonDataTableHead,
  CarbonDataTableCell,
} from '../carbon/CarbonDataTable';
import { CarbonTabs, CarbonTabsList, CarbonTabsTrigger, CarbonTabsContent } from '../carbon/CarbonTabs';
import { CarbonBreadcrumb, CarbonBreadcrumbItem } from '../carbon/CarbonBreadcrumb';
import { CarbonPagination } from '../carbon/CarbonPagination';
import { CarbonSelect, CarbonSelectItem, CarbonSelectGroup, CarbonSelectLabel } from '../carbon/CarbonSelect';
import { 
  CarbonDropdownMenu, 
  CarbonDropdownMenuTrigger, 
  CarbonDropdownMenuContent,
  CarbonDropdownMenuItem,
  CarbonDropdownMenuCheckboxItem,
  CarbonDropdownMenuRadioGroup,
  CarbonDropdownMenuRadioItem,
  CarbonDropdownMenuLabel,
  CarbonDropdownMenuSeparator,
  CarbonDropdownMenuGroup,
  CarbonDropdownMenuShortcut
} from '../carbon/CarbonDropdownMenu';
import {
  CarbonContextMenu,
  CarbonContextMenuTrigger,
  CarbonContextMenuContent,
  CarbonContextMenuItem,
  CarbonContextMenuCheckboxItem,
  CarbonContextMenuRadioGroup,
  CarbonContextMenuRadioItem,
  CarbonContextMenuLabel,
  CarbonContextMenuSeparator,
  CarbonContextMenuShortcut
} from '../carbon/CarbonContextMenu';
import { CarbonList, CarbonListItem, CarbonListHeader, CarbonListDivider } from '../carbon/CarbonList';
import { ComponentVariation } from './ComponentPreview';

// Re-export new component examples
export { 
  accordionExamples,
  badgeExamples,
  carouselExamples,
  checkboxExamples,
  collapsibleExamples,
  typographyExamples
} from './newComponentExamples';

// Button Examples
export const buttonExamples: ComponentVariation[] = [
  {
    name: 'Variants',
    component: (
      <div className="flex flex-wrap gap-4">
        <CarbonButton variant="primary">Primary</CarbonButton>
        <CarbonButton variant="secondary">Secondary</CarbonButton>
        <CarbonButton variant="tertiary">Tertiary</CarbonButton>
        <CarbonButton variant="ghost">Ghost</CarbonButton>
        <CarbonButton variant="danger">Danger</CarbonButton>
      </div>
    ),
    code: `import { CarbonButton } from './components/carbon/CarbonButton';

export default function Example() {
  return (
    <div className="flex gap-4">
      <CarbonButton variant="primary">Primary</CarbonButton>
      <CarbonButton variant="secondary">Secondary</CarbonButton>
      <CarbonButton variant="tertiary">Tertiary</CarbonButton>
      <CarbonButton variant="ghost">Ghost</CarbonButton>
      <CarbonButton variant="danger">Danger</CarbonButton>
    </div>
  );
}`,
  },
  {
    name: 'Sizes',
    component: (
      <div className="flex flex-wrap items-center gap-4">
        <CarbonButton size="sm">Small</CarbonButton>
        <CarbonButton size="md">Medium</CarbonButton>
        <CarbonButton size="lg">Large</CarbonButton>
        <CarbonButton size="xl">Extra Large</CarbonButton>
      </div>
    ),
    code: `import { CarbonButton } from './components/carbon/CarbonButton';

export default function Example() {
  return (
    <div className="flex items-center gap-4">
      <CarbonButton size="sm">Small</CarbonButton>
      <CarbonButton size="md">Medium</CarbonButton>
      <CarbonButton size="lg">Large</CarbonButton>
      <CarbonButton size="xl">Extra Large</CarbonButton>
    </div>
  );
}`,
  },
  {
    name: 'With Icons',
    component: (
      <div className="flex flex-wrap gap-4">
        <CarbonButton icon={<Plus className="w-4 h-4" />} iconPosition="left">
          Add Item
        </CarbonButton>
        <CarbonButton icon={<ArrowRight className="w-4 h-4" />} iconPosition="right">
          Continue
        </CarbonButton>
        <CarbonButton variant="danger" icon={<Trash2 className="w-4 h-4" />}>
          Delete
        </CarbonButton>
      </div>
    ),
    code: `import { CarbonButton } from './components/carbon/CarbonButton';
import { Plus, ArrowRight, Trash2 } from 'lucide-react';

export default function Example() {
  return (
    <div className="flex gap-4">
      <CarbonButton icon={<Plus className="w-4 h-4" />} iconPosition="left">
        Add Item
      </CarbonButton>
      <CarbonButton icon={<ArrowRight className="w-4 h-4" />} iconPosition="right">
        Continue
      </CarbonButton>
      <CarbonButton variant="danger" icon={<Trash2 className="w-4 h-4" />}>
        Delete
      </CarbonButton>
    </div>
  );
}`,
  },
  {
    name: 'States',
    component: (
      <div className="flex flex-wrap gap-4">
        <CarbonButton>Default</CarbonButton>
        <CarbonButton disabled>Disabled</CarbonButton>
        <CarbonButton variant="secondary" disabled>Disabled Secondary</CarbonButton>
      </div>
    ),
    code: `import { CarbonButton } from './components/carbon/CarbonButton';

export default function Example() {
  return (
    <div className="flex gap-4">
      <CarbonButton>Default</CarbonButton>
      <CarbonButton disabled>Disabled</CarbonButton>
      <CarbonButton variant="secondary" disabled>Disabled Secondary</CarbonButton>
    </div>
  );
}`,
  },
];

// Input Examples
export const inputExamples: ComponentVariation[] = [
  {
    name: 'Basic',
    component: (
      <div className="w-full max-w-md space-y-6">
        <CarbonInput 
          label="Username" 
          placeholder="Enter your username"
          helperText="Choose a unique username"
        />
        <CarbonInput 
          label="Email" 
          type="email"
          placeholder="email@example.com"
        />
      </div>
    ),
    code: `import { CarbonInput } from './components/carbon/CarbonInput';

export default function Example() {
  return (
    <div className="space-y-6">
      <CarbonInput 
        label="Username" 
        placeholder="Enter your username"
        helperText="Choose a unique username"
      />
      <CarbonInput 
        label="Email" 
        type="email"
        placeholder="email@example.com"
      />
    </div>
  );
}`,
  },
  {
    name: 'Error State',
    component: (
      <div className="w-full max-w-md space-y-6">
        <CarbonInput 
          label="Password" 
          type="password"
          error
          errorText="Password must be at least 8 characters"
        />
      </div>
    ),
    code: `import { CarbonInput } from './components/carbon/CarbonInput';

export default function Example() {
  return (
    <CarbonInput 
      label="Password" 
      type="password"
      error
      errorText="Password must be at least 8 characters"
    />
  );
}`,
  },
  {
    name: 'Disabled',
    component: (
      <div className="w-full max-w-md">
        <CarbonInput 
          label="Readonly Field" 
          value="This field is disabled"
          disabled
        />
      </div>
    ),
    code: `import { CarbonInput } from './components/carbon/CarbonInput';

export default function Example() {
  return (
    <CarbonInput 
      label="Readonly Field" 
      value="This field is disabled"
      disabled
    />
  );
}`,
  },
];

// Card Examples
export const cardExamples: ComponentVariation[] = [
  {
    name: 'Basic',
    component: (
      <CarbonCard className="max-w-md">
        <CarbonCardHeader>
          <CarbonCardTitle>Card Title</CarbonCardTitle>
          <CarbonCardDescription>
            This is a description of the card content.
          </CarbonCardDescription>
        </CarbonCardHeader>
        <CarbonCardContent>
          <p>Card content goes here. This can include any type of information or data visualization.</p>
        </CarbonCardContent>
        <CarbonCardActions>
          <CarbonButton variant="tertiary" size="sm">Cancel</CarbonButton>
          <CarbonButton size="sm">Confirm</CarbonButton>
        </CarbonCardActions>
      </CarbonCard>
    ),
    code: `import { 
  CarbonCard, 
  CarbonCardHeader, 
  CarbonCardTitle, 
  CarbonCardDescription,
  CarbonCardContent,
  CarbonCardActions 
} from './components/carbon/CarbonCard';
import { CarbonButton } from './components/carbon/CarbonButton';

export default function Example() {
  return (
    <CarbonCard>
      <CarbonCardHeader>
        <CarbonCardTitle>Card Title</CarbonCardTitle>
        <CarbonCardDescription>
          This is a description of the card content.
        </CarbonCardDescription>
      </CarbonCardHeader>
      <CarbonCardContent>
        <p>Card content goes here.</p>
      </CarbonCardContent>
      <CarbonCardActions>
        <CarbonButton variant="tertiary" size="sm">Cancel</CarbonButton>
        <CarbonButton size="sm">Confirm</CarbonButton>
      </CarbonCardActions>
    </CarbonCard>
  );
}`,
  },
  {
    name: 'Clickable',
    component: (
      <CarbonCard clickable className="max-w-md">
        <CarbonCardHeader>
          <CarbonCardTitle>Clickable Card</CarbonCardTitle>
          <CarbonCardDescription>
            This card is clickable and shows hover effects.
          </CarbonCardDescription>
        </CarbonCardHeader>
        <CarbonCardContent>
          <p>Click anywhere on this card to trigger an action.</p>
        </CarbonCardContent>
      </CarbonCard>
    ),
    code: `import { CarbonCard, CarbonCardHeader, CarbonCardTitle, CarbonCardDescription, CarbonCardContent } from './components/carbon/CarbonCard';

export default function Example() {
  return (
    <CarbonCard clickable onClick={() => console.log('Card clicked')}>
      <CarbonCardHeader>
        <CarbonCardTitle>Clickable Card</CarbonCardTitle>
        <CarbonCardDescription>
          This card is clickable and shows hover effects.
        </CarbonCardDescription>
      </CarbonCardHeader>
      <CarbonCardContent>
        <p>Click anywhere on this card to trigger an action.</p>
      </CarbonCardContent>
    </CarbonCard>
  );
}`,
  },
];

// Data Table Examples
export const dataTableExamples: ComponentVariation[] = [
  {
    name: 'Basic',
    component: (
      <div className="w-full max-w-3xl">
        <CarbonDataTable>
          <CarbonDataTableHeader>
            <CarbonDataTableRow>
              <CarbonDataTableHead>Name</CarbonDataTableHead>
              <CarbonDataTableHead>Role</CarbonDataTableHead>
              <CarbonDataTableHead>Location</CarbonDataTableHead>
              <CarbonDataTableHead>Status</CarbonDataTableHead>
            </CarbonDataTableRow>
          </CarbonDataTableHeader>
          <CarbonDataTableBody>
            <CarbonDataTableRow>
              <CarbonDataTableCell>John Doe</CarbonDataTableCell>
              <CarbonDataTableCell>Developer</CarbonDataTableCell>
              <CarbonDataTableCell>San Francisco</CarbonDataTableCell>
              <CarbonDataTableCell>Active</CarbonDataTableCell>
            </CarbonDataTableRow>
            <CarbonDataTableRow>
              <CarbonDataTableCell>Jane Smith</CarbonDataTableCell>
              <CarbonDataTableCell>Designer</CarbonDataTableCell>
              <CarbonDataTableCell>New York</CarbonDataTableCell>
              <CarbonDataTableCell>Active</CarbonDataTableCell>
            </CarbonDataTableRow>
            <CarbonDataTableRow>
              <CarbonDataTableCell>Bob Johnson</CarbonDataTableCell>
              <CarbonDataTableCell>Manager</CarbonDataTableCell>
              <CarbonDataTableCell>Austin</CarbonDataTableCell>
              <CarbonDataTableCell>Away</CarbonDataTableCell>
            </CarbonDataTableRow>
          </CarbonDataTableBody>
        </CarbonDataTable>
      </div>
    ),
    code: `import {
  CarbonDataTable,
  CarbonDataTableHeader,
  CarbonDataTableBody,
  CarbonDataTableRow,
  CarbonDataTableHead,
  CarbonDataTableCell,
} from './components/carbon/CarbonDataTable';

export default function Example() {
  return (
    <CarbonDataTable>
      <CarbonDataTableHeader>
        <CarbonDataTableRow>
          <CarbonDataTableHead>Name</CarbonDataTableHead>
          <CarbonDataTableHead>Role</CarbonDataTableHead>
          <CarbonDataTableHead>Location</CarbonDataTableHead>
          <CarbonDataTableHead>Status</CarbonDataTableHead>
        </CarbonDataTableRow>
      </CarbonDataTableHeader>
      <CarbonDataTableBody>
        <CarbonDataTableRow>
          <CarbonDataTableCell>John Doe</CarbonDataTableCell>
          <CarbonDataTableCell>Developer</CarbonDataTableCell>
          <CarbonDataTableCell>San Francisco</CarbonDataTableCell>
          <CarbonDataTableCell>Active</CarbonDataTableCell>
        </CarbonDataTableRow>
        {/* More rows... */}
      </CarbonDataTableBody>
    </CarbonDataTable>
  );
}`,
  },
  {
    name: 'Zebra Striping',
    component: (
      <div className="w-full max-w-3xl">
        <CarbonDataTable zebra>
          <CarbonDataTableHeader>
            <CarbonDataTableRow>
              <CarbonDataTableHead>Product</CarbonDataTableHead>
              <CarbonDataTableHead>Price</CarbonDataTableHead>
              <CarbonDataTableHead>Stock</CarbonDataTableHead>
            </CarbonDataTableRow>
          </CarbonDataTableHeader>
          <CarbonDataTableBody zebra>
            <CarbonDataTableRow>
              <CarbonDataTableCell>Laptop</CarbonDataTableCell>
              <CarbonDataTableCell>$999</CarbonDataTableCell>
              <CarbonDataTableCell>15</CarbonDataTableCell>
            </CarbonDataTableRow>
            <CarbonDataTableRow>
              <CarbonDataTableCell>Mouse</CarbonDataTableCell>
              <CarbonDataTableCell>$29</CarbonDataTableCell>
              <CarbonDataTableCell>150</CarbonDataTableCell>
            </CarbonDataTableRow>
            <CarbonDataTableRow>
              <CarbonDataTableCell>Keyboard</CarbonDataTableCell>
              <CarbonDataTableCell>$79</CarbonDataTableCell>
              <CarbonDataTableCell>82</CarbonDataTableCell>
            </CarbonDataTableRow>
            <CarbonDataTableRow>
              <CarbonDataTableCell>Monitor</CarbonDataTableCell>
              <CarbonDataTableCell>$299</CarbonDataTableCell>
              <CarbonDataTableCell>42</CarbonDataTableCell>
            </CarbonDataTableRow>
          </CarbonDataTableBody>
        </CarbonDataTable>
      </div>
    ),
    code: `import {
  CarbonDataTable,
  CarbonDataTableHeader,
  CarbonDataTableBody,
  CarbonDataTableRow,
  CarbonDataTableHead,
  CarbonDataTableCell,
} from './components/carbon/CarbonDataTable';

export default function Example() {
  return (
    <CarbonDataTable zebra>
      <CarbonDataTableHeader>
        <CarbonDataTableRow>
          <CarbonDataTableHead>Product</CarbonDataTableHead>
          <CarbonDataTableHead>Price</CarbonDataTableHead>
          <CarbonDataTableHead>Stock</CarbonDataTableHead>
        </CarbonDataTableRow>
      </CarbonDataTableHeader>
      <CarbonDataTableBody zebra>
        <CarbonDataTableRow>
          <CarbonDataTableCell>Laptop</CarbonDataTableCell>
          <CarbonDataTableCell>$999</CarbonDataTableCell>
          <CarbonDataTableCell>15</CarbonDataTableCell>
        </CarbonDataTableRow>
        {/* More rows... */}
      </CarbonDataTableBody>
    </CarbonDataTable>
  );
}`,
  },
];

// Tabs Examples
export const tabsExamples: ComponentVariation[] = [
  {
    name: 'Basic',
    component: (
      <div className="w-full max-w-2xl">
        <CarbonTabs defaultValue="tab1">
          <CarbonTabsList>
            <CarbonTabsTrigger value="tab1">Overview</CarbonTabsTrigger>
            <CarbonTabsTrigger value="tab2">Details</CarbonTabsTrigger>
            <CarbonTabsTrigger value="tab3">Settings</CarbonTabsTrigger>
          </CarbonTabsList>
          <CarbonTabsContent value="tab1">
            <p>This is the overview tab content. It provides a high-level summary of the information.</p>
          </CarbonTabsContent>
          <CarbonTabsContent value="tab2">
            <p>This is the details tab content. It contains more detailed information about the subject.</p>
          </CarbonTabsContent>
          <CarbonTabsContent value="tab3">
            <p>This is the settings tab content. Users can configure options here.</p>
          </CarbonTabsContent>
        </CarbonTabs>
      </div>
    ),
    code: `import { CarbonTabs, CarbonTabsList, CarbonTabsTrigger, CarbonTabsContent } from './components/carbon/CarbonTabs';

export default function Example() {
  return (
    <CarbonTabs defaultValue="tab1">
      <CarbonTabsList>
        <CarbonTabsTrigger value="tab1">Overview</CarbonTabsTrigger>
        <CarbonTabsTrigger value="tab2">Details</CarbonTabsTrigger>
        <CarbonTabsTrigger value="tab3">Settings</CarbonTabsTrigger>
      </CarbonTabsList>
      <CarbonTabsContent value="tab1">
        <p>Overview content...</p>
      </CarbonTabsContent>
      <CarbonTabsContent value="tab2">
        <p>Details content...</p>
      </CarbonTabsContent>
      <CarbonTabsContent value="tab3">
        <p>Settings content...</p>
      </CarbonTabsContent>
    </CarbonTabs>
  );
}`,
  },
];

// Breadcrumb Examples
export const breadcrumbExamples: ComponentVariation[] = [
  {
    name: 'Basic',
    component: (
      <CarbonBreadcrumb>
        <CarbonBreadcrumbItem href="/">Home</CarbonBreadcrumbItem>
        <CarbonBreadcrumbItem href="/products">Products</CarbonBreadcrumbItem>
        <CarbonBreadcrumbItem href="/products/electronics">Electronics</CarbonBreadcrumbItem>
        <CarbonBreadcrumbItem current>Laptops</CarbonBreadcrumbItem>
      </CarbonBreadcrumb>
    ),
    code: `import { CarbonBreadcrumb, CarbonBreadcrumbItem } from './components/carbon/CarbonBreadcrumb';

export default function Example() {
  return (
    <CarbonBreadcrumb>
      <CarbonBreadcrumbItem href="/">Home</CarbonBreadcrumbItem>
      <CarbonBreadcrumbItem href="/products">Products</CarbonBreadcrumbItem>
      <CarbonBreadcrumbItem href="/products/electronics">Electronics</CarbonBreadcrumbItem>
      <CarbonBreadcrumbItem current>Laptops</CarbonBreadcrumbItem>
    </CarbonBreadcrumb>
  );
}`,
  },
];

// Pagination Examples  
export const paginationExamples: ComponentVariation[] = [
  {
    name: 'Basic',
    component: (
      <div className="w-full max-w-3xl">
        <CarbonPagination
          currentPage={1}
          totalPages={10}
          onPageChange={(page) => console.log('Page changed to:', page)}
        />
      </div>
    ),
    code: `import { CarbonPagination } from './components/carbon/CarbonPagination';

export default function Example() {
  const [currentPage, setCurrentPage] = useState(1);
  
  return (
    <CarbonPagination
      currentPage={currentPage}
      totalPages={10}
      onPageChange={setCurrentPage}
    />
  );
}`,
  },
  {
    name: 'With Items Per Page',
    component: (
      <div className="w-full max-w-3xl">
        <CarbonPagination
          currentPage={2}
          totalPages={15}
          totalItems={150}
          itemsPerPage={10}
          onPageChange={(page) => console.log('Page changed to:', page)}
          onItemsPerPageChange={(items) => console.log('Items per page changed to:', items)}
        />
      </div>
    ),
    code: `import { CarbonPagination } from './components/carbon/CarbonPagination';

export default function Example() {
  const [currentPage, setCurrentPage] = useState(2);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  
  return (
    <CarbonPagination
      currentPage={currentPage}
      totalPages={15}
      totalItems={150}
      itemsPerPage={itemsPerPage}
      onPageChange={setCurrentPage}
      onItemsPerPageChange={setItemsPerPage}
    />
  );
}`,
  },
];

// Select Examples
export const selectExamples: ComponentVariation[] = [
  {
    name: 'Basic',
    component: (
      <div className="w-full max-w-md space-y-6">
        <CarbonSelect label="Region" placeholder="Choose a region" helperText="Select your preferred region">
          <CarbonSelectItem value="us-east">US East</CarbonSelectItem>
          <CarbonSelectItem value="us-west">US West</CarbonSelectItem>
          <CarbonSelectItem value="eu-central">EU Central</CarbonSelectItem>
          <CarbonSelectItem value="ap-south">AP South</CarbonSelectItem>
        </CarbonSelect>
      </div>
    ),
    code: `import { CarbonSelect, CarbonSelectItem } from './components/carbon/CarbonSelect';

export default function Example() {
  return (
    <CarbonSelect label="Region" placeholder="Choose a region" helperText="Select your preferred region">
      <CarbonSelectItem value="us-east">US East</CarbonSelectItem>
      <CarbonSelectItem value="us-west">US West</CarbonSelectItem>
      <CarbonSelectItem value="eu-central">EU Central</CarbonSelectItem>
      <CarbonSelectItem value="ap-south">AP South</CarbonSelectItem>
    </CarbonSelect>
  );
}`,
  },
  {
    name: 'With Groups',
    component: (
      <div className="w-full max-w-md">
        <CarbonSelect label="Service" placeholder="Select a service">
          <CarbonSelectGroup label="Compute">
            <CarbonSelectItem value="ec2">EC2 Instances</CarbonSelectItem>
            <CarbonSelectItem value="lambda">Lambda Functions</CarbonSelectItem>
            <CarbonSelectItem value="ecs">Container Service</CarbonSelectItem>
          </CarbonSelectGroup>
          <CarbonSelectGroup label="Storage">
            <CarbonSelectItem value="s3">S3 Buckets</CarbonSelectItem>
            <CarbonSelectItem value="ebs">EBS Volumes</CarbonSelectItem>
          </CarbonSelectGroup>
        </CarbonSelect>
      </div>
    ),
    code: `import { CarbonSelect, CarbonSelectItem, CarbonSelectGroup } from './components/carbon/CarbonSelect';

export default function Example() {
  return (
    <CarbonSelect label="Service" placeholder="Select a service">
      <CarbonSelectGroup label="Compute">
        <CarbonSelectItem value="ec2">EC2 Instances</CarbonSelectItem>
        <CarbonSelectItem value="lambda">Lambda Functions</CarbonSelectItem>
      </CarbonSelectGroup>
      <CarbonSelectGroup label="Storage">
        <CarbonSelectItem value="s3">S3 Buckets</CarbonSelectItem>
        <CarbonSelectItem value="ebs">EBS Volumes</CarbonSelectItem>
      </CarbonSelectGroup>
    </CarbonSelect>
  );
}`,
  },
  {
    name: 'Error State',
    component: (
      <div className="w-full max-w-md">
        <CarbonSelect 
          label="Account Type" 
          placeholder="Select account type"
          error
          errorText="Account type is required"
        >
          <CarbonSelectItem value="personal">Personal</CarbonSelectItem>
          <CarbonSelectItem value="business">Business</CarbonSelectItem>
          <CarbonSelectItem value="enterprise">Enterprise</CarbonSelectItem>
        </CarbonSelect>
      </div>
    ),
    code: `import { CarbonSelect, CarbonSelectItem } from './components/carbon/CarbonSelect';

export default function Example() {
  return (
    <CarbonSelect 
      label="Account Type" 
      placeholder="Select account type"
      error
      errorText="Account type is required"
    >
      <CarbonSelectItem value="personal">Personal</CarbonSelectItem>
      <CarbonSelectItem value="business">Business</CarbonSelectItem>
      <CarbonSelectItem value="enterprise">Enterprise</CarbonSelectItem>
    </CarbonSelect>
  );
}`,
  },
];

// List Examples
export const listExamples: ComponentVariation[] = [
  {
    name: 'Basic',
    component: (
      <div className="w-full max-w-md">
        <CarbonList>
          <CarbonListItem icon={<User className="w-5 h-5" />}>John Doe</CarbonListItem>
          <CarbonListItem icon={<User className="w-5 h-5" />}>Jane Smith</CarbonListItem>
          <CarbonListItem icon={<User className="w-5 h-5" />}>Bob Johnson</CarbonListItem>
          <CarbonListItem icon={<User className="w-5 h-5" />}>Alice Williams</CarbonListItem>
        </CarbonList>
      </div>
    ),
    code: `import { CarbonList, CarbonListItem } from './components/carbon/CarbonList';
import { User } from 'lucide-react';

export default function Example() {
  return (
    <CarbonList>
      <CarbonListItem icon={<User className="w-5 h-5" />}>John Doe</CarbonListItem>
      <CarbonListItem icon={<User className="w-5 h-5" />}>Jane Smith</CarbonListItem>
      <CarbonListItem icon={<User className="w-5 h-5" />}>Bob Johnson</CarbonListItem>
      <CarbonListItem icon={<User className="w-5 h-5" />}>Alice Williams</CarbonListItem>
    </CarbonList>
  );
}`,
  },
  {
    name: 'Clickable with Actions',
    component: (
      <div className="w-full max-w-md">
        <CarbonList>
          <CarbonListItem 
            clickable 
            icon={<FileText className="w-5 h-5" />}
            actions={<Download className="w-4 h-4" />}
            onClick={() => console.log('Clicked')}
          >
            Document.pdf
          </CarbonListItem>
          <CarbonListItem 
            clickable 
            icon={<Image className="w-5 h-5" />}
            actions={<Download className="w-4 h-4" />}
          >
            Photo.jpg
          </CarbonListItem>
          <CarbonListItem 
            clickable 
            icon={<Video className="w-5 h-5" />}
            actions={<Download className="w-4 h-4" />}
          >
            Video.mp4
          </CarbonListItem>
        </CarbonList>
      </div>
    ),
    code: `import { CarbonList, CarbonListItem } from './components/carbon/CarbonList';
import { FileText, Image, Video, Download } from 'lucide-react';

export default function Example() {
  return (
    <CarbonList>
      <CarbonListItem 
        clickable 
        icon={<FileText className="w-5 h-5" />}
        actions={<Download className="w-4 h-4" />}
        onClick={() => console.log('Clicked')}
      >
        Document.pdf
      </CarbonListItem>
      {/* More items... */}
    </CarbonList>
  );
}`,
  },
  {
    name: 'Divided with Header',
    component: (
      <div className="w-full max-w-md">
        <CarbonList variant="divided">
          <CarbonListHeader>Team Members</CarbonListHeader>
          <CarbonListItem active icon={<User className="w-5 h-5" />}>John Doe (You)</CarbonListItem>
          <CarbonListItem icon={<User className="w-5 h-5" />}>Jane Smith</CarbonListItem>
          <CarbonListDivider />
          <CarbonListHeader>Pending Invitations</CarbonListHeader>
          <CarbonListItem disabled icon={<Mail className="w-5 h-5" />}>bob@example.com</CarbonListItem>
        </CarbonList>
      </div>
    ),
    code: `import { CarbonList, CarbonListItem, CarbonListHeader, CarbonListDivider } from './components/carbon/CarbonList';
import { User, Mail } from 'lucide-react';

export default function Example() {
  return (
    <CarbonList variant="divided">
      <CarbonListHeader>Team Members</CarbonListHeader>
      <CarbonListItem active icon={<User className="w-5 h-5" />}>John Doe (You)</CarbonListItem>
      <CarbonListItem icon={<User className="w-5 h-5" />}>Jane Smith</CarbonListItem>
      <CarbonListDivider />
      <CarbonListHeader>Pending Invitations</CarbonListHeader>
      <CarbonListItem disabled icon={<Mail className="w-5 h-5" />}>bob@example.com</CarbonListItem>
    </CarbonList>
  );
}`,
  },
];

// Dropdown Menu Examples
export const dropdownMenuExamples: ComponentVariation[] = [
  {
    name: 'Basic',
    component: (
      <div className="flex justify-center">
        <CarbonDropdownMenu>
          <CarbonDropdownMenuTrigger asChild>
            <CarbonButton variant="secondary">Actions</CarbonButton>
          </CarbonDropdownMenuTrigger>
          <CarbonDropdownMenuContent>
            <CarbonDropdownMenuItem>
              <User className="w-4 h-4" />
              Profile
            </CarbonDropdownMenuItem>
            <CarbonDropdownMenuItem>
              <Settings className="w-4 h-4" />
              Settings
            </CarbonDropdownMenuItem>
            <CarbonDropdownMenuSeparator />
            <CarbonDropdownMenuItem variant="destructive">
              <LogOut className="w-4 h-4" />
              Logout
            </CarbonDropdownMenuItem>
          </CarbonDropdownMenuContent>
        </CarbonDropdownMenu>
      </div>
    ),
    code: `import { 
  CarbonDropdownMenu, 
  CarbonDropdownMenuTrigger,
  CarbonDropdownMenuContent, 
  CarbonDropdownMenuItem,
  CarbonDropdownMenuSeparator 
} from './components/carbon/CarbonDropdownMenu';
import { CarbonButton } from './components/carbon/CarbonButton';
import { User, Settings, LogOut } from 'lucide-react';

export default function Example() {
  return (
    <CarbonDropdownMenu>
      <CarbonDropdownMenuTrigger asChild>
        <CarbonButton variant="secondary">Actions</CarbonButton>
      </CarbonDropdownMenuTrigger>
      <CarbonDropdownMenuContent>
        <CarbonDropdownMenuItem>
          <User className="w-4 h-4" />
          Profile
        </CarbonDropdownMenuItem>
        <CarbonDropdownMenuItem>
          <Settings className="w-4 h-4" />
          Settings
        </CarbonDropdownMenuItem>
        <CarbonDropdownMenuSeparator />
        <CarbonDropdownMenuItem variant="destructive">
          <LogOut className="w-4 h-4" />
          Logout
        </CarbonDropdownMenuItem>
      </CarbonDropdownMenuContent>
    </CarbonDropdownMenu>
  );
}`,
  },
  {
    name: 'With Checkboxes',
    component: (
      <div className="flex justify-center">
        <CarbonDropdownMenu>
          <CarbonDropdownMenuTrigger asChild>
            <CarbonButton variant="secondary">View Options</CarbonButton>
          </CarbonDropdownMenuTrigger>
          <CarbonDropdownMenuContent>
            <CarbonDropdownMenuLabel>Display</CarbonDropdownMenuLabel>
            <CarbonDropdownMenuSeparator />
            <CarbonDropdownMenuCheckboxItem checked={true}>
              Show Toolbar
            </CarbonDropdownMenuCheckboxItem>
            <CarbonDropdownMenuCheckboxItem checked={false}>
              Show Sidebar
            </CarbonDropdownMenuCheckboxItem>
            <CarbonDropdownMenuCheckboxItem checked={true}>
              Show Footer
            </CarbonDropdownMenuCheckboxItem>
          </CarbonDropdownMenuContent>
        </CarbonDropdownMenu>
      </div>
    ),
    code: `import { 
  CarbonDropdownMenu, 
  CarbonDropdownMenuTrigger,
  CarbonDropdownMenuContent,
  CarbonDropdownMenuCheckboxItem,
  CarbonDropdownMenuLabel,
  CarbonDropdownMenuSeparator
} from './components/carbon/CarbonDropdownMenu';
import { CarbonButton } from './components/carbon/CarbonButton';

export default function Example() {
  const [showToolbar, setShowToolbar] = useState(true);
  const [showSidebar, setShowSidebar] = useState(false);
  const [showFooter, setShowFooter] = useState(true);

  return (
    <CarbonDropdownMenu>
      <CarbonDropdownMenuTrigger asChild>
        <CarbonButton variant="secondary">View Options</CarbonButton>
      </CarbonDropdownMenuTrigger>
      <CarbonDropdownMenuContent>
        <CarbonDropdownMenuLabel>Display</CarbonDropdownMenuLabel>
        <CarbonDropdownMenuSeparator />
        <CarbonDropdownMenuCheckboxItem 
          checked={showToolbar}
          onCheckedChange={setShowToolbar}
        >
          Show Toolbar
        </CarbonDropdownMenuCheckboxItem>
        <CarbonDropdownMenuCheckboxItem 
          checked={showSidebar}
          onCheckedChange={setShowSidebar}
        >
          Show Sidebar
        </CarbonDropdownMenuCheckboxItem>
        <CarbonDropdownMenuCheckboxItem 
          checked={showFooter}
          onCheckedChange={setShowFooter}
        >
          Show Footer
        </CarbonDropdownMenuCheckboxItem>
      </CarbonDropdownMenuContent>
    </CarbonDropdownMenu>
  );
}`,
  },
  {
    name: 'With Radio Group',
    component: (
      <div className="flex justify-center">
        <CarbonDropdownMenu>
          <CarbonDropdownMenuTrigger asChild>
            <CarbonButton variant="secondary">Theme</CarbonButton>
          </CarbonDropdownMenuTrigger>
          <CarbonDropdownMenuContent>
            <CarbonDropdownMenuLabel>Select Theme</CarbonDropdownMenuLabel>
            <CarbonDropdownMenuSeparator />
            <CarbonDropdownMenuRadioGroup value="light">
              <CarbonDropdownMenuRadioItem value="light">Light</CarbonDropdownMenuRadioItem>
              <CarbonDropdownMenuRadioItem value="dark">Dark</CarbonDropdownMenuRadioItem>
              <CarbonDropdownMenuRadioItem value="system">System</CarbonDropdownMenuRadioItem>
            </CarbonDropdownMenuRadioGroup>
          </CarbonDropdownMenuContent>
        </CarbonDropdownMenu>
      </div>
    ),
    code: `import { 
  CarbonDropdownMenu, 
  CarbonDropdownMenuTrigger,
  CarbonDropdownMenuContent,
  CarbonDropdownMenuRadioGroup,
  CarbonDropdownMenuRadioItem,
  CarbonDropdownMenuLabel,
  CarbonDropdownMenuSeparator
} from './components/carbon/CarbonDropdownMenu';
import { CarbonButton } from './components/carbon/CarbonButton';

export default function Example() {
  const [theme, setTheme] = useState('light');

  return (
    <CarbonDropdownMenu>
      <CarbonDropdownMenuTrigger asChild>
        <CarbonButton variant="secondary">Theme</CarbonButton>
      </CarbonDropdownMenuTrigger>
      <CarbonDropdownMenuContent>
        <CarbonDropdownMenuLabel>Select Theme</CarbonDropdownMenuLabel>
        <CarbonDropdownMenuSeparator />
        <CarbonDropdownMenuRadioGroup value={theme} onValueChange={setTheme}>
          <CarbonDropdownMenuRadioItem value="light">Light</CarbonDropdownMenuRadioItem>
          <CarbonDropdownMenuRadioItem value="dark">Dark</CarbonDropdownMenuRadioItem>
          <CarbonDropdownMenuRadioItem value="system">System</CarbonDropdownMenuRadioItem>
        </CarbonDropdownMenuRadioGroup>
      </CarbonDropdownMenuContent>
    </CarbonDropdownMenu>
  );
}`,
  },
];

// Context Menu Examples
export const contextMenuExamples: ComponentVariation[] = [
  {
    name: 'Basic',
    component: (
      <div className="flex justify-center items-center p-12">
        <CarbonContextMenu>
          <CarbonContextMenuTrigger asChild>
            <div className="w-64 h-32 bg-layer-02 border-2 border-dashed border-ui-03 flex items-center justify-center text-text-02">
              Right-click here
            </div>
          </CarbonContextMenuTrigger>
          <CarbonContextMenuContent>
            <CarbonContextMenuItem>
              View
            </CarbonContextMenuItem>
            <CarbonContextMenuItem>
              Edit
            </CarbonContextMenuItem>
            <CarbonContextMenuSeparator />
            <CarbonContextMenuItem>Duplicate</CarbonContextMenuItem>
            <CarbonContextMenuSeparator />
            <CarbonContextMenuItem variant="destructive">
              <Trash2 className="w-4 h-4" />
              Delete
            </CarbonContextMenuItem>
          </CarbonContextMenuContent>
        </CarbonContextMenu>
      </div>
    ),
    code: `import { 
  CarbonContextMenu, 
  CarbonContextMenuTrigger,
  CarbonContextMenuContent, 
  CarbonContextMenuItem,
  CarbonContextMenuSeparator 
} from './components/carbon/CarbonContextMenu';
import { Trash2 } from 'lucide-react';

export default function Example() {
  return (
    <CarbonContextMenu>
      <CarbonContextMenuTrigger asChild>
        <div>Right-click here</div>
      </CarbonContextMenuTrigger>
      <CarbonContextMenuContent>
        <CarbonContextMenuItem>View</CarbonContextMenuItem>
        <CarbonContextMenuItem>Edit</CarbonContextMenuItem>
        <CarbonContextMenuSeparator />
        <CarbonContextMenuItem>Duplicate</CarbonContextMenuItem>
        <CarbonContextMenuSeparator />
        <CarbonContextMenuItem variant="destructive">
          <Trash2 className="w-4 h-4" />
          Delete
        </CarbonContextMenuItem>
      </CarbonContextMenuContent>
    </CarbonContextMenu>
  );
}`,
  },
  {
    name: 'With Shortcuts',
    component: (
      <div className="flex justify-center items-center p-12">
        <CarbonContextMenu>
          <CarbonContextMenuTrigger asChild>
            <div className="w-64 h-32 bg-layer-02 border-2 border-dashed border-ui-03 flex items-center justify-center text-text-02">
              Right-click for shortcuts
            </div>
          </CarbonContextMenuTrigger>
          <CarbonContextMenuContent>
            <CarbonContextMenuItem>
              Cut
              <CarbonContextMenuShortcut>⌘X</CarbonContextMenuShortcut>
            </CarbonContextMenuItem>
            <CarbonContextMenuItem>
              Copy
              <CarbonContextMenuShortcut>⌘C</CarbonContextMenuShortcut>
            </CarbonContextMenuItem>
            <CarbonContextMenuItem>
              Paste
              <CarbonContextMenuShortcut>⌘V</CarbonContextMenuShortcut>
            </CarbonContextMenuItem>
          </CarbonContextMenuContent>
        </CarbonContextMenu>
      </div>
    ),
    code: `import { 
  CarbonContextMenu, 
  CarbonContextMenuTrigger,
  CarbonContextMenuContent, 
  CarbonContextMenuItem,
  CarbonContextMenuShortcut
} from './components/carbon/CarbonContextMenu';

export default function Example() {
  return (
    <CarbonContextMenu>
      <CarbonContextMenuTrigger asChild>
        <div>Right-click for shortcuts</div>
      </CarbonContextMenuTrigger>
      <CarbonContextMenuContent>
        <CarbonContextMenuItem>
          Cut
          <CarbonContextMenuShortcut>⌘X</CarbonContextMenuShortcut>
        </CarbonContextMenuItem>
        <CarbonContextMenuItem>
          Copy
          <CarbonContextMenuShortcut>⌘C</CarbonContextMenuShortcut>
        </CarbonContextMenuItem>
        <CarbonContextMenuItem>
          Paste
          <CarbonContextMenuShortcut>⌘V</CarbonContextMenuShortcut>
        </CarbonContextMenuItem>
      </CarbonContextMenuContent>
    </CarbonContextMenu>
  );
}`,
  },
];
