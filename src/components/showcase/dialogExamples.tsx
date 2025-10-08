import React from 'react';
import { ComponentVariation } from './ComponentPreview';
import { CarbonButton } from '../carbon/CarbonButton';
import { CarbonCombobox, CarbonComboboxOption } from '../carbon/CarbonCombobox';
import {
  CarbonDialog,
  CarbonDialogTrigger,
  CarbonDialogContent,
  CarbonDialogHeader,
  CarbonDialogFooter,
  CarbonDialogTitle,
  CarbonDialogDescription,
  CarbonDialogBody,
} from '../carbon/CarbonDialog';
import {
  CarbonAlertDialog,
  CarbonAlertDialogTrigger,
  CarbonAlertDialogContent,
  CarbonAlertDialogHeader,
  CarbonAlertDialogFooter,
  CarbonAlertDialogTitle,
  CarbonAlertDialogDescription,
  CarbonAlertDialogBody,
  CarbonAlertDialogAction,
  CarbonAlertDialogCancel,
} from '../carbon/CarbonAlertDialog';
import {
  CarbonDrawer,
  CarbonDrawerTrigger,
  CarbonDrawerContent,
  CarbonDrawerHeader,
  CarbonDrawerFooter,
  CarbonDrawerTitle,
  CarbonDrawerDescription,
  CarbonDrawerBody,
} from '../carbon/CarbonDrawer';
import {
  CarbonSheet,
  CarbonSheetTrigger,
  CarbonSheetContent,
  CarbonSheetHeader,
  CarbonSheetFooter,
  CarbonSheetTitle,
  CarbonSheetDescription,
  CarbonSheetBody,
  CarbonSheetClose,
} from '../carbon/CarbonSheet';
import {
  CarbonHoverCard,
  CarbonHoverCardTrigger,
  CarbonHoverCardContent,
} from '../carbon/CarbonHoverCard';
import {
  CarbonPopover,
  CarbonPopoverTrigger,
  CarbonPopoverContent,
} from '../carbon/CarbonPopover';
import { CarbonSkeleton, CarbonSkeletonText, CarbonSkeletonCard, CarbonSkeletonAvatar } from '../carbon/CarbonSkeleton';
import { CarbonToaster, toast } from '../carbon/CarbonToast';
import { CarbonTooltip } from '../carbon/CarbonTooltip';
import { Info, Calendar, User, Settings } from 'lucide-react';

const frameworks: CarbonComboboxOption[] = [
  { value: 'react', label: 'React' },
  { value: 'vue', label: 'Vue' },
  { value: 'angular', label: 'Angular' },
  { value: 'svelte', label: 'Svelte' },
  { value: 'ember', label: 'Ember' },
];

// Combobox Example Components
const ComboboxBasic = () => {
  const [value, setValue] = React.useState('');
  return (
    <div className="w-full max-w-sm">
      <CarbonCombobox
        options={frameworks}
        value={value}
        onValueChange={setValue}
        placeholder="Select framework..."
        label="Framework"
        helperText="Choose your preferred framework"
      />
    </div>
  );
};

const ComboboxWithError = () => {
  const [value, setValue] = React.useState('');
  return (
    <div className="w-full max-w-sm">
      <CarbonCombobox
        options={frameworks}
        value={value}
        onValueChange={setValue}
        placeholder="Select framework..."
        label="Framework"
        error
        errorText="Please select a framework"
      />
    </div>
  );
};

// Combobox Examples
export const comboboxExamples: ComponentVariation[] = [
  {
    name: 'Basic',
    component: <ComboboxBasic />,
    code: `import { CarbonCombobox } from './components/carbon/CarbonCombobox';

const frameworks = [
  { value: 'react', label: 'React' },
  { value: 'vue', label: 'Vue' },
  { value: 'angular', label: 'Angular' },
];

export default function Example() {
  const [value, setValue] = React.useState('');
  
  return (
    <CarbonCombobox
      options={frameworks}
      value={value}
      onValueChange={setValue}
      placeholder="Select framework..."
      label="Framework"
      helperText="Choose your preferred framework"
    />
  );
}`,
  },
  {
    name: 'With Error',
    component: <ComboboxWithError />,
    code: `import { CarbonCombobox } from './components/carbon/CarbonCombobox';

export default function Example() {
  const [value, setValue] = React.useState('');
  
  return (
    <CarbonCombobox
      options={frameworks}
      value={value}
      onValueChange={setValue}
      placeholder="Select framework..."
      label="Framework"
      error
      errorText="Please select a framework"
    />
  );
}`,
  },
];

// Dialog Examples
export const dialogExamples: ComponentVariation[] = [
  {
    name: 'Basic',
    component: (
      <CarbonDialog>
        <CarbonDialogTrigger asChild>
          <CarbonButton variant="primary">Open Dialog</CarbonButton>
        </CarbonDialogTrigger>
        <CarbonDialogContent>
          <CarbonDialogHeader>
            <CarbonDialogTitle>Dialog Title</CarbonDialogTitle>
            <CarbonDialogDescription>
              This is a description of what this dialog is about.
            </CarbonDialogDescription>
          </CarbonDialogHeader>
          <CarbonDialogBody>
            <p>
              This is the main content of the dialog. You can add any content here,
              including forms, text, or other components.
            </p>
          </CarbonDialogBody>
          <CarbonDialogFooter>
            <CarbonButton variant="secondary">Cancel</CarbonButton>
            <CarbonButton variant="primary">Confirm</CarbonButton>
          </CarbonDialogFooter>
        </CarbonDialogContent>
      </CarbonDialog>
    ),
    code: `import {
  CarbonDialog,
  CarbonDialogTrigger,
  CarbonDialogContent,
  CarbonDialogHeader,
  CarbonDialogFooter,
  CarbonDialogTitle,
  CarbonDialogDescription,
  CarbonDialogBody,
} from './components/carbon/CarbonDialog';
import { CarbonButton } from './components/carbon/CarbonButton';

export default function Example() {
  return (
    <CarbonDialog>
      <CarbonDialogTrigger asChild>
        <CarbonButton variant="primary">Open Dialog</CarbonButton>
      </CarbonDialogTrigger>
      <CarbonDialogContent>
        <CarbonDialogHeader>
          <CarbonDialogTitle>Dialog Title</CarbonDialogTitle>
          <CarbonDialogDescription>
            This is a description of what this dialog is about.
          </CarbonDialogDescription>
        </CarbonDialogHeader>
        <CarbonDialogBody>
          <p>
            This is the main content of the dialog.
          </p>
        </CarbonDialogBody>
        <CarbonDialogFooter>
          <CarbonButton variant="secondary">Cancel</CarbonButton>
          <CarbonButton variant="primary">Confirm</CarbonButton>
        </CarbonDialogFooter>
      </CarbonDialogContent>
    </CarbonDialog>
  );
}`,
  },
];

// Alert Dialog Examples
export const alertDialogExamples: ComponentVariation[] = [
  {
    name: 'Destructive Action',
    component: (
      <CarbonAlertDialog>
        <CarbonAlertDialogTrigger asChild>
          <CarbonButton variant="danger">Delete Item</CarbonButton>
        </CarbonAlertDialogTrigger>
        <CarbonAlertDialogContent>
          <CarbonAlertDialogHeader>
            <CarbonAlertDialogTitle>Are you absolutely sure?</CarbonAlertDialogTitle>
            <CarbonAlertDialogDescription>
              This action cannot be undone. This will permanently delete your item.
            </CarbonAlertDialogDescription>
          </CarbonAlertDialogHeader>
          <CarbonAlertDialogFooter>
            <CarbonAlertDialogCancel>Cancel</CarbonAlertDialogCancel>
            <CarbonAlertDialogAction>Delete</CarbonAlertDialogAction>
          </CarbonAlertDialogFooter>
        </CarbonAlertDialogContent>
      </CarbonAlertDialog>
    ),
    code: `import {
  CarbonAlertDialog,
  CarbonAlertDialogTrigger,
  CarbonAlertDialogContent,
  CarbonAlertDialogHeader,
  CarbonAlertDialogFooter,
  CarbonAlertDialogTitle,
  CarbonAlertDialogDescription,
  CarbonAlertDialogAction,
  CarbonAlertDialogCancel,
} from './components/carbon/CarbonAlertDialog';
import { CarbonButton } from './components/carbon/CarbonButton';

export default function Example() {
  return (
    <CarbonAlertDialog>
      <CarbonAlertDialogTrigger asChild>
        <CarbonButton variant="danger">Delete Item</CarbonButton>
      </CarbonAlertDialogTrigger>
      <CarbonAlertDialogContent>
        <CarbonAlertDialogHeader>
          <CarbonAlertDialogTitle>Are you absolutely sure?</CarbonAlertDialogTitle>
          <CarbonAlertDialogDescription>
            This action cannot be undone. This will permanently delete your item.
          </CarbonAlertDialogDescription>
        </CarbonAlertDialogHeader>
        <CarbonAlertDialogFooter>
          <CarbonAlertDialogCancel>Cancel</CarbonAlertDialogCancel>
          <CarbonAlertDialogAction>Delete</CarbonAlertDialogAction>
        </CarbonAlertDialogFooter>
      </CarbonAlertDialogContent>
    </CarbonAlertDialog>
  );
}`,
  },
];

// Drawer Examples
export const drawerExamples: ComponentVariation[] = [
  {
    name: 'Bottom Drawer',
    component: (
      <CarbonDrawer>
        <CarbonDrawerTrigger asChild>
          <CarbonButton variant="primary">Open Drawer</CarbonButton>
        </CarbonDrawerTrigger>
        <CarbonDrawerContent>
          <CarbonDrawerHeader>
            <CarbonDrawerTitle>Drawer Title</CarbonDrawerTitle>
            <CarbonDrawerDescription>
              This is a drawer that slides in from the bottom.
            </CarbonDrawerDescription>
          </CarbonDrawerHeader>
          <CarbonDrawerBody>
            <p>Content goes here.</p>
          </CarbonDrawerBody>
          <CarbonDrawerFooter>
            <CarbonButton variant="secondary">Cancel</CarbonButton>
            <CarbonButton variant="primary">Submit</CarbonButton>
          </CarbonDrawerFooter>
        </CarbonDrawerContent>
      </CarbonDrawer>
    ),
    code: `import {
  CarbonDrawer,
  CarbonDrawerTrigger,
  CarbonDrawerContent,
  CarbonDrawerHeader,
  CarbonDrawerFooter,
  CarbonDrawerTitle,
  CarbonDrawerDescription,
  CarbonDrawerBody,
} from './components/carbon/CarbonDrawer';
import { CarbonButton } from './components/carbon/CarbonButton';

export default function Example() {
  return (
    <CarbonDrawer>
      <CarbonDrawerTrigger asChild>
        <CarbonButton variant="primary">Open Drawer</CarbonButton>
      </CarbonDrawerTrigger>
      <CarbonDrawerContent>
        <CarbonDrawerHeader>
          <CarbonDrawerTitle>Drawer Title</CarbonDrawerTitle>
          <CarbonDrawerDescription>
            This is a drawer that slides in from the bottom.
          </CarbonDrawerDescription>
        </CarbonDrawerHeader>
        <CarbonDrawerBody>
          <p>Content goes here.</p>
        </CarbonDrawerBody>
        <CarbonDrawerFooter>
          <CarbonButton variant="secondary">Cancel</CarbonButton>
          <CarbonButton variant="primary">Submit</CarbonButton>
        </CarbonDrawerFooter>
      </CarbonDrawerContent>
    </CarbonDrawer>
  );
}`,
  },
];

// Sheet Examples
export const sheetExamples: ComponentVariation[] = [
  {
    name: 'Right Sheet',
    component: (
      <CarbonSheet>
        <CarbonSheetTrigger asChild>
          <CarbonButton variant="primary" icon={<Settings />}>
            Open Settings
          </CarbonButton>
        </CarbonSheetTrigger>
        <CarbonSheetContent>
          <CarbonSheetHeader>
            <CarbonSheetTitle>Settings</CarbonSheetTitle>
            <CarbonSheetDescription>
              Manage your account settings and preferences.
            </CarbonSheetDescription>
          </CarbonSheetHeader>
          <CarbonSheetBody>
            <div className="space-y-[var(--spacing-04)]">
              <div>
                <h6 className="text-text-01 mb-[var(--spacing-02)]">Profile</h6>
                <p className="text-text-02">Update your profile information.</p>
              </div>
              <div>
                <h6 className="text-text-01 mb-[var(--spacing-02)]">Privacy</h6>
                <p className="text-text-02">Manage your privacy settings.</p>
              </div>
            </div>
          </CarbonSheetBody>
          <CarbonSheetFooter>
            <CarbonSheetClose asChild>
              <CarbonButton variant="secondary">Close</CarbonButton>
            </CarbonSheetClose>
            <CarbonButton variant="primary">Save Changes</CarbonButton>
          </CarbonSheetFooter>
        </CarbonSheetContent>
      </CarbonSheet>
    ),
    code: `import {
  CarbonSheet,
  CarbonSheetTrigger,
  CarbonSheetContent,
  CarbonSheetHeader,
  CarbonSheetFooter,
  CarbonSheetTitle,
  CarbonSheetDescription,
  CarbonSheetBody,
  CarbonSheetClose,
} from './components/carbon/CarbonSheet';
import { CarbonButton } from './components/carbon/CarbonButton';
import { Settings } from 'lucide-react';

export default function Example() {
  return (
    <CarbonSheet>
      <CarbonSheetTrigger asChild>
        <CarbonButton variant="primary" icon={<Settings />}>
          Open Settings
        </CarbonButton>
      </CarbonSheetTrigger>
      <CarbonSheetContent>
        <CarbonSheetHeader>
          <CarbonSheetTitle>Settings</CarbonSheetTitle>
          <CarbonSheetDescription>
            Manage your account settings and preferences.
          </CarbonSheetDescription>
        </CarbonSheetHeader>
        <CarbonSheetBody>
          <div className="space-y-4">
            <div>
              <h6>Profile</h6>
              <p>Update your profile information.</p>
            </div>
            <div>
              <h6>Privacy</h6>
              <p>Manage your privacy settings.</p>
            </div>
          </div>
        </CarbonSheetBody>
        <CarbonSheetFooter>
          <CarbonSheetClose asChild>
            <CarbonButton variant="secondary">Close</CarbonButton>
          </CarbonSheetClose>
          <CarbonButton variant="primary">Save Changes</CarbonButton>
        </CarbonSheetFooter>
      </CarbonSheetContent>
    </CarbonSheet>
  );
}`,
  },
];

// Hover Card Examples
export const hoverCardExamples: ComponentVariation[] = [
  {
    name: 'User Profile',
    component: (
      <CarbonHoverCard>
        <CarbonHoverCardTrigger asChild>
          <button className="text-link-01 hover:underline cursor-pointer">
            @username
          </button>
        </CarbonHoverCardTrigger>
        <CarbonHoverCardContent>
          <div className="space-y-[var(--spacing-03)]">
            <div className="flex items-center gap-[var(--spacing-03)]">
              <div className="w-10 h-10 rounded-full bg-ui-03 flex items-center justify-center">
                <User className="w-5 h-5 text-icon-01" />
              </div>
              <div>
                <h6 className="text-text-01">User Name</h6>
                <p className="text-text-03 text-xs">@username</p>
              </div>
            </div>
            <p className="text-text-02 text-sm">
              Software developer and designer passionate about creating great user experiences.
            </p>
            <div className="flex gap-[var(--spacing-04)] text-xs text-text-03">
              <div><span className="text-text-01">123</span> Following</div>
              <div><span className="text-text-01">456</span> Followers</div>
            </div>
          </div>
        </CarbonHoverCardContent>
      </CarbonHoverCard>
    ),
    code: `import {
  CarbonHoverCard,
  CarbonHoverCardTrigger,
  CarbonHoverCardContent,
} from './components/carbon/CarbonHoverCard';
import { User } from 'lucide-react';

export default function Example() {
  return (
    <CarbonHoverCard>
      <CarbonHoverCardTrigger asChild>
        <button className="text-link-01 hover:underline">
          @username
        </button>
      </CarbonHoverCardTrigger>
      <CarbonHoverCardContent>
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-ui-03 flex items-center justify-center">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h6>User Name</h6>
              <p className="text-xs">@username</p>
            </div>
          </div>
          <p className="text-sm">
            Software developer and designer.
          </p>
        </div>
      </CarbonHoverCardContent>
    </CarbonHoverCard>
  );
}`,
  },
];

// Popover Examples
export const popoverExamples: ComponentVariation[] = [
  {
    name: 'Calendar Popover',
    component: (
      <CarbonPopover>
        <CarbonPopoverTrigger asChild>
          <CarbonButton variant="secondary" icon={<Calendar />}>
            Pick a date
          </CarbonButton>
        </CarbonPopoverTrigger>
        <CarbonPopoverContent>
          <div className="space-y-[var(--spacing-04)]">
            <h6 className="text-text-01">Select Date</h6>
            <div className="text-text-02 text-sm">
              <p>Calendar component would go here.</p>
              <p className="mt-[var(--spacing-02)] text-text-03">
                Selected: {new Date().toLocaleDateString()}
              </p>
            </div>
          </div>
        </CarbonPopoverContent>
      </CarbonPopover>
    ),
    code: `import {
  CarbonPopover,
  CarbonPopoverTrigger,
  CarbonPopoverContent,
} from './components/carbon/CarbonPopover';
import { CarbonButton } from './components/carbon/CarbonButton';
import { Calendar } from 'lucide-react';

export default function Example() {
  return (
    <CarbonPopover>
      <CarbonPopoverTrigger asChild>
        <CarbonButton variant="secondary" icon={<Calendar />}>
          Pick a date
        </CarbonButton>
      </CarbonPopoverTrigger>
      <CarbonPopoverContent>
        <div className="space-y-4">
          <h6>Select Date</h6>
          <div className="text-sm">
            <p>Calendar component would go here.</p>
            <p className="mt-2">
              Selected: {new Date().toLocaleDateString()}
            </p>
          </div>
        </div>
      </CarbonPopoverContent>
    </CarbonPopover>
  );
}`,
  },
];

// Skeleton Examples
export const skeletonExamples: ComponentVariation[] = [
  {
    name: 'Variants',
    component: (
      <div className="space-y-[var(--spacing-05)]">
        <div>
          <p className="text-text-02 mb-[var(--spacing-02)] text-sm">Text</p>
          <CarbonSkeleton variant="text" />
        </div>
        <div>
          <p className="text-text-02 mb-[var(--spacing-02)] text-sm">Rectangle</p>
          <CarbonSkeleton variant="rect" />
        </div>
        <div>
          <p className="text-text-02 mb-[var(--spacing-02)] text-sm">Circle</p>
          <CarbonSkeleton variant="circle" />
        </div>
      </div>
    ),
    code: `import { CarbonSkeleton } from './components/carbon/CarbonSkeleton';

export default function Example() {
  return (
    <div className="space-y-5">
      <CarbonSkeleton variant="text" />
      <CarbonSkeleton variant="rect" />
      <CarbonSkeleton variant="circle" />
    </div>
  );
}`,
  },
  {
    name: 'Pre-built Components',
    component: (
      <div className="space-y-[var(--spacing-06)]">
        <div>
          <p className="text-text-02 mb-[var(--spacing-03)] text-sm">Card Skeleton</p>
          <CarbonSkeletonCard />
        </div>
        <div>
          <p className="text-text-02 mb-[var(--spacing-03)] text-sm">Avatar Skeleton</p>
          <CarbonSkeletonAvatar />
        </div>
        <div>
          <p className="text-text-02 mb-[var(--spacing-03)] text-sm">Text Skeleton</p>
          <CarbonSkeletonText lines={4} />
        </div>
      </div>
    ),
    code: `import { CarbonSkeletonCard, CarbonSkeletonAvatar, CarbonSkeletonText } from './components/carbon/CarbonSkeleton';

export default function Example() {
  return (
    <div className="space-y-6">
      <CarbonSkeletonCard />
      <CarbonSkeletonAvatar />
      <CarbonSkeletonText lines={4} />
    </div>
  );
}`,
  },
];

// Toast Examples
export const toastExamples: ComponentVariation[] = [
  {
    name: 'Toast Variants',
    component: (
      <div className="flex flex-wrap gap-[var(--spacing-03)]">
        <CarbonToaster />
        <CarbonButton
          variant="primary"
          onClick={() => toast.message('This is a default toast')}
        >
          Default
        </CarbonButton>
        <CarbonButton
          variant="primary"
          onClick={() => toast.success('Operation completed successfully!')}
        >
          Success
        </CarbonButton>
        <CarbonButton
          variant="danger"
          onClick={() => toast.error('An error occurred!')}
        >
          Error
        </CarbonButton>
        <CarbonButton
          variant="secondary"
          onClick={() => toast.info('Here is some information')}
        >
          Info
        </CarbonButton>
        <CarbonButton
          variant="secondary"
          onClick={() => toast.warning('Please be careful')}
        >
          Warning
        </CarbonButton>
      </div>
    ),
    code: `import { CarbonToaster, toast } from './components/carbon/CarbonToast';
import { CarbonButton } from './components/carbon/CarbonButton';

export default function Example() {
  return (
    <>
      <CarbonToaster />
      <div className="flex gap-3">
        <CarbonButton onClick={() => toast.message('Default toast')}>
          Default
        </CarbonButton>
        <CarbonButton onClick={() => toast.success('Success!')}>
          Success
        </CarbonButton>
        <CarbonButton onClick={() => toast.error('Error!')}>
          Error
        </CarbonButton>
        <CarbonButton onClick={() => toast.info('Info')}>
          Info
        </CarbonButton>
        <CarbonButton onClick={() => toast.warning('Warning')}>
          Warning
        </CarbonButton>
      </div>
    </>
  );
}`,
  },
];

// Tooltip Examples
export const tooltipExamples: ComponentVariation[] = [
  {
    name: 'Basic',
    component: (
      <div className="flex flex-wrap gap-[var(--spacing-05)]">
        <CarbonTooltip content="This is a tooltip">
          <CarbonButton variant="secondary">Hover me</CarbonButton>
        </CarbonTooltip>
        <CarbonTooltip content="Top tooltip" side="top">
          <CarbonButton variant="secondary">Top</CarbonButton>
        </CarbonTooltip>
        <CarbonTooltip content="Right tooltip" side="right">
          <CarbonButton variant="secondary">Right</CarbonButton>
        </CarbonTooltip>
        <CarbonTooltip content="Bottom tooltip" side="bottom">
          <CarbonButton variant="secondary">Bottom</CarbonButton>
        </CarbonTooltip>
        <CarbonTooltip content="Left tooltip" side="left">
          <CarbonButton variant="secondary">Left</CarbonButton>
        </CarbonTooltip>
      </div>
    ),
    code: `import { CarbonTooltip } from './components/carbon/CarbonTooltip';
import { CarbonButton } from './components/carbon/CarbonButton';

export default function Example() {
  return (
    <div className="flex gap-5">
      <CarbonTooltip content="This is a tooltip">
        <CarbonButton variant="secondary">Hover me</CarbonButton>
      </CarbonTooltip>
      <CarbonTooltip content="Top tooltip" side="top">
        <CarbonButton variant="secondary">Top</CarbonButton>
      </CarbonTooltip>
      <CarbonTooltip content="Right tooltip" side="right">
        <CarbonButton variant="secondary">Right</CarbonButton>
      </CarbonTooltip>
    </div>
  );
}`,
  },
  {
    name: 'With Icons',
    component: (
      <div className="flex gap-[var(--spacing-03)]">
        <CarbonTooltip content="More information">
          <button className="p-[var(--spacing-02)] text-icon-01 hover:bg-hover-ui transition-colors">
            <Info className="w-4 h-4" />
          </button>
        </CarbonTooltip>
        <CarbonTooltip content="User settings">
          <button className="p-[var(--spacing-02)] text-icon-01 hover:bg-hover-ui transition-colors">
            <Settings className="w-4 h-4" />
          </button>
        </CarbonTooltip>
      </div>
    ),
    code: `import { CarbonTooltip } from './components/carbon/CarbonTooltip';
import { Info, Settings } from 'lucide-react';

export default function Example() {
  return (
    <div className="flex gap-3">
      <CarbonTooltip content="More information">
        <button className="p-2 hover:bg-hover-ui">
          <Info className="w-4 h-4" />
        </button>
      </CarbonTooltip>
      <CarbonTooltip content="User settings">
        <button className="p-2 hover:bg-hover-ui">
          <Settings className="w-4 h-4" />
        </button>
      </CarbonTooltip>
    </div>
  );
}`,
  },
];
