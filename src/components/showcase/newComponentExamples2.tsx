import React, { useState } from 'react';
import { CarbonCalendar } from '../carbon/CarbonCalendar';
import { CarbonDatePicker } from '../carbon/CarbonDatePicker';
import { CarbonEmpty } from '../carbon/CarbonEmpty';
import {
  CarbonResizablePanelGroup,
  CarbonResizablePanel,
  CarbonResizableHandle,
} from '../carbon/CarbonResizable';
import { CarbonSeparator } from '../carbon/CarbonSeparator';
import { CarbonSlider } from '../carbon/CarbonSlider';
import { CarbonSpinner } from '../carbon/CarbonSpinner';
import { CarbonSwitch } from '../carbon/CarbonSwitch';
import { CarbonTextarea } from '../carbon/CarbonTextarea';
import { 
  FileQuestion, 
  Inbox, 
  ShoppingCart, 
  Users,
  Settings,
  Bell
} from 'lucide-react';
import { CarbonButton } from '../carbon/CarbonButton';

// Calendar Example Components
const CalendarDefault = () => {
  const [date, setDate] = useState<Date>();
  return <CarbonCalendar selected={date} onSelect={setDate} />;
};

const CalendarDisabled = () => <CarbonCalendar disabled />;

// Date Picker Example Components
const DatePickerDefault = () => {
  const [date, setDate] = useState<Date>();
  return (
    <div className="w-80">
      <CarbonDatePicker
        label="Select date"
        helperText="Choose a date from the calendar"
        value={date}
        onChange={setDate}
        placeholder="MM/DD/YYYY"
      />
    </div>
  );
};

const DatePickerError = () => (
  <div className="w-80">
    <CarbonDatePicker
      label="Due date"
      error
      errorText="Please select a valid date"
      placeholder="MM/DD/YYYY"
    />
  </div>
);

// Empty State Example Components
const EmptyDefault = () => (
  <div className="w-96">
    <CarbonEmpty
      icon={<FileQuestion className="w-12 h-12" />}
      title="No results found"
      description="Try adjusting your search or filter to find what you're looking for."
    />
  </div>
);

const EmptyWithAction = () => (
  <div className="w-96">
    <CarbonEmpty
      icon={<Inbox className="w-12 h-12" />}
      title="No messages"
      description="You don't have any messages yet. Start a conversation to get started."
      action={<CarbonButton variant="primary">Start Conversation</CarbonButton>}
    />
  </div>
);

const EmptyCart = () => (
  <div className="w-96">
    <CarbonEmpty
      icon={<ShoppingCart className="w-12 h-12" />}
      title="Your cart is empty"
      description="Browse our products and add items to your cart."
      action={<CarbonButton variant="primary">Browse Products</CarbonButton>}
    />
  </div>
);

// Resizable Example Components
const ResizableHorizontal = () => (
  <CarbonResizablePanelGroup direction="horizontal" className="min-h-[200px]">
    <CarbonResizablePanel defaultSize={50}>
      <div className="flex h-full items-center justify-center">
        <span className="text-text-01">Left Panel</span>
      </div>
    </CarbonResizablePanel>
    <CarbonResizableHandle />
    <CarbonResizablePanel defaultSize={50}>
      <div className="flex h-full items-center justify-center">
        <span className="text-text-01">Right Panel</span>
      </div>
    </CarbonResizablePanel>
  </CarbonResizablePanelGroup>
);

const ResizableVertical = () => (
  <CarbonResizablePanelGroup direction="vertical" className="min-h-[400px]">
    <CarbonResizablePanel defaultSize={50}>
      <div className="flex h-full items-center justify-center">
        <span className="text-text-01">Top Panel</span>
      </div>
    </CarbonResizablePanel>
    <CarbonResizableHandle />
    <CarbonResizablePanel defaultSize={50}>
      <div className="flex h-full items-center justify-center">
        <span className="text-text-01">Bottom Panel</span>
      </div>
    </CarbonResizablePanel>
  </CarbonResizablePanelGroup>
);

// Separator Example Components
const SeparatorHorizontal = () => (
  <div className="w-full">
    <div className="space-y-1">
      <h4 className="text-text-01">Section Title</h4>
      <p className="text-text-02 text-sm">
        This is some content above the separator.
      </p>
    </div>
    <CarbonSeparator className="my-[var(--spacing-05)]" />
    <div className="space-y-1">
      <h4 className="text-text-01">Another Section</h4>
      <p className="text-text-02 text-sm">
        This is some content below the separator.
      </p>
    </div>
  </div>
);

const SeparatorVertical = () => (
  <div className="flex h-20 items-center space-x-4">
    <div className="text-text-01">Item 1</div>
    <CarbonSeparator orientation="vertical" />
    <div className="text-text-01">Item 2</div>
    <CarbonSeparator orientation="vertical" />
    <div className="text-text-01">Item 3</div>
  </div>
);

// Slider Example Components
const SliderDefault = () => {
  const [value, setValue] = useState([50]);
  return (
    <div className="w-80">
      <CarbonSlider
        label="Volume"
        helperText={`Value: ${value[0]}`}
        value={value}
        onValueChange={setValue}
      />
    </div>
  );
};

const SliderRange = () => {
  const [value, setValue] = useState([25, 75]);
  return (
    <div className="w-80">
      <CarbonSlider
        label="Price Range"
        helperText={`$${value[0]} - $${value[1]}`}
        value={value}
        onValueChange={setValue}
        min={0}
        max={100}
        step={1}
      />
    </div>
  );
};

const SliderWithSteps = () => {
  const [value, setValue] = useState([5]);
  return (
    <div className="w-80">
      <CarbonSlider
        label="Rating"
        helperText={`${value[0]} stars`}
        value={value}
        onValueChange={setValue}
        min={0}
        max={10}
        step={1}
      />
    </div>
  );
};

// Spinner Example Components
const SpinnerSizes = () => (
  <div className="flex items-center gap-8">
    <CarbonSpinner size="sm" />
    <CarbonSpinner size="md" />
    <CarbonSpinner size="lg" />
  </div>
);

const SpinnerWithText = () => (
  <div className="flex flex-col items-center gap-4">
    <CarbonSpinner size="md" />
    <p className="text-text-02">Loading...</p>
  </div>
);

// Switch Example Components
const SwitchDefault = () => {
  const [checked, setChecked] = useState(false);
  return (
    <div className="w-80">
      <CarbonSwitch
        label="Enable notifications"
        helperText="Receive alerts for important updates"
        checked={checked}
        onCheckedChange={setChecked}
      />
    </div>
  );
};

const SwitchSizes = () => {
  const [checked1, setChecked1] = useState(false);
  const [checked2, setChecked2] = useState(true);
  return (
    <div className="w-80 space-y-4">
      <CarbonSwitch
        label="Small switch"
        size="sm"
        checked={checked1}
        onCheckedChange={setChecked1}
      />
      <CarbonSwitch
        label="Medium switch"
        size="md"
        checked={checked2}
        onCheckedChange={setChecked2}
      />
    </div>
  );
};

const SwitchDisabled = () => (
  <div className="w-80 space-y-4">
    <CarbonSwitch
      label="Disabled (off)"
      disabled
      checked={false}
    />
    <CarbonSwitch
      label="Disabled (on)"
      disabled
      checked={true}
    />
  </div>
);

// Textarea Example Components
const TextareaDefault = () => {
  const [value, setValue] = useState('');
  return (
    <div className="w-full max-w-lg">
      <CarbonTextarea
        label="Description"
        placeholder="Enter a description..."
        helperText="Provide a detailed description"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
    </div>
  );
};

const TextareaWithError = () => (
  <div className="w-full max-w-lg">
    <CarbonTextarea
      label="Comments"
      placeholder="Add your comments..."
      error
      errorText="This field is required"
    />
  </div>
);

const TextareaCustomRows = () => {
  const [value, setValue] = useState('');
  return (
    <div className="w-full max-w-lg">
      <CarbonTextarea
        label="Notes"
        placeholder="Add your notes..."
        rows={8}
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
    </div>
  );
};

// Export examples
export const calendarExamples = [
  {
    name: 'Default',
    component: <CalendarDefault />,
    code: `import { CarbonCalendar } from './components/carbon/CarbonCalendar';

function Example() {
  const [date, setDate] = React.useState<Date>();

  return (
    <CarbonCalendar
      selected={date}
      onSelect={setDate}
    />
  );
}`,
  },
  {
    name: 'Disabled',
    component: <CalendarDisabled />,
    code: `import { CarbonCalendar } from './components/carbon/CarbonCalendar';

function Example() {
  return <CarbonCalendar disabled />;
}`,
  },
];

export const datePickerExamples = [
  {
    name: 'Default',
    component: <DatePickerDefault />,
    code: `import { CarbonDatePicker } from './components/carbon/CarbonDatePicker';

function Example() {
  const [date, setDate] = React.useState<Date>();

  return (
    <CarbonDatePicker
      label="Select date"
      helperText="Choose a date from the calendar"
      value={date}
      onChange={setDate}
      placeholder="MM/DD/YYYY"
    />
  );
}`,
  },
  {
    name: 'With Error',
    component: <DatePickerError />,
    code: `import { CarbonDatePicker } from './components/carbon/CarbonDatePicker';

function Example() {
  return (
    <CarbonDatePicker
      label="Due date"
      error
      errorText="Please select a valid date"
      placeholder="MM/DD/YYYY"
    />
  );
}`,
  },
];

export const emptyExamples = [
  {
    name: 'Default',
    component: <EmptyDefault />,
    code: `import { CarbonEmpty } from './components/carbon/CarbonEmpty';
import { FileQuestion } from 'lucide-react';

function Example() {
  return (
    <CarbonEmpty
      icon={<FileQuestion className="w-12 h-12" />}
      title="No results found"
      description="Try adjusting your search or filter to find what you're looking for."
    />
  );
}`,
  },
  {
    name: 'With Action',
    component: <EmptyWithAction />,
    code: `import { CarbonEmpty } from './components/carbon/CarbonEmpty';
import { CarbonButton } from './components/carbon/CarbonButton';
import { Inbox } from 'lucide-react';

function Example() {
  return (
    <CarbonEmpty
      icon={<Inbox className="w-12 h-12" />}
      title="No messages"
      description="You don't have any messages yet. Start a conversation to get started."
      action={<CarbonButton variant="primary">Start Conversation</CarbonButton>}
    />
  );
}`,
  },
  {
    name: 'Empty Cart',
    component: <EmptyCart />,
    code: `import { CarbonEmpty } from './components/carbon/CarbonEmpty';
import { CarbonButton } from './components/carbon/CarbonButton';
import { ShoppingCart } from 'lucide-react';

function Example() {
  return (
    <CarbonEmpty
      icon={<ShoppingCart className="w-12 h-12" />}
      title="Your cart is empty"
      description="Browse our products and add items to your cart."
      action={<CarbonButton variant="primary">Browse Products</CarbonButton>}
    />
  );
}`,
  },
];

export const resizableExamples = [
  {
    name: 'Horizontal',
    component: <ResizableHorizontal />,
    code: `import {
  CarbonResizablePanelGroup,
  CarbonResizablePanel,
  CarbonResizableHandle,
} from './components/carbon/CarbonResizable';

function Example() {
  return (
    <CarbonResizablePanelGroup direction="horizontal">
      <CarbonResizablePanel defaultSize={50}>
        <div className="flex h-full items-center justify-center">
          <span className="text-text-01">Left Panel</span>
        </div>
      </CarbonResizablePanel>
      <CarbonResizableHandle />
      <CarbonResizablePanel defaultSize={50}>
        <div className="flex h-full items-center justify-center">
          <span className="text-text-01">Right Panel</span>
        </div>
      </CarbonResizablePanel>
    </CarbonResizablePanelGroup>
  );
}`,
  },
  {
    name: 'Vertical',
    component: <ResizableVertical />,
    code: `import {
  CarbonResizablePanelGroup,
  CarbonResizablePanel,
  CarbonResizableHandle,
} from './components/carbon/CarbonResizable';

function Example() {
  return (
    <CarbonResizablePanelGroup direction="vertical">
      <CarbonResizablePanel defaultSize={50}>
        <div className="flex h-full items-center justify-center">
          <span className="text-text-01">Top Panel</span>
        </div>
      </CarbonResizablePanel>
      <CarbonResizableHandle />
      <CarbonResizablePanel defaultSize={50}>
        <div className="flex h-full items-center justify-center">
          <span className="text-text-01">Bottom Panel</span>
        </div>
      </CarbonResizablePanel>
    </CarbonResizablePanelGroup>
  );
}`,
  },
];

export const separatorExamples = [
  {
    name: 'Horizontal',
    component: <SeparatorHorizontal />,
    code: `import { CarbonSeparator } from './components/carbon/CarbonSeparator';

function Example() {
  return (
    <div>
      <div className="space-y-1">
        <h4 className="text-text-01">Section Title</h4>
        <p className="text-text-02 text-sm">
          This is some content above the separator.
        </p>
      </div>
      <CarbonSeparator className="my-[var(--spacing-05)]" />
      <div className="space-y-1">
        <h4 className="text-text-01">Another Section</h4>
        <p className="text-text-02 text-sm">
          This is some content below the separator.
        </p>
      </div>
    </div>
  );
}`,
  },
  {
    name: 'Vertical',
    component: <SeparatorVertical />,
    code: `import { CarbonSeparator } from './components/carbon/CarbonSeparator';

function Example() {
  return (
    <div className="flex h-20 items-center space-x-4">
      <div className="text-text-01">Item 1</div>
      <CarbonSeparator orientation="vertical" />
      <div className="text-text-01">Item 2</div>
      <CarbonSeparator orientation="vertical" />
      <div className="text-text-01">Item 3</div>
    </div>
  );
}`,
  },
];

export const sliderExamples = [
  {
    name: 'Default',
    component: <SliderDefault />,
    code: `import { CarbonSlider } from './components/carbon/CarbonSlider';

function Example() {
  const [value, setValue] = React.useState([50]);

  return (
    <CarbonSlider
      label="Volume"
      helperText={\`Value: \${value[0]}\`}
      value={value}
      onValueChange={setValue}
    />
  );
}`,
  },
  {
    name: 'Range',
    component: <SliderRange />,
    code: `import { CarbonSlider } from './components/carbon/CarbonSlider';

function Example() {
  const [value, setValue] = React.useState([25, 75]);

  return (
    <CarbonSlider
      label="Price Range"
      helperText={\`$\${value[0]} - $\${value[1]}\`}
      value={value}
      onValueChange={setValue}
      min={0}
      max={100}
      step={1}
    />
  );
}`,
  },
  {
    name: 'With Steps',
    component: <SliderWithSteps />,
    code: `import { CarbonSlider } from './components/carbon/CarbonSlider';

function Example() {
  const [value, setValue] = React.useState([5]);

  return (
    <CarbonSlider
      label="Rating"
      helperText={\`\${value[0]} stars\`}
      value={value}
      onValueChange={setValue}
      min={0}
      max={10}
      step={1}
    />
  );
}`,
  },
];

export const spinnerExamples = [
  {
    name: 'Sizes',
    component: <SpinnerSizes />,
    code: `import { CarbonSpinner } from './components/carbon/CarbonSpinner';

function Example() {
  return (
    <div className="flex items-center gap-8">
      <CarbonSpinner size="sm" />
      <CarbonSpinner size="md" />
      <CarbonSpinner size="lg" />
    </div>
  );
}`,
  },
  {
    name: 'With Text',
    component: <SpinnerWithText />,
    code: `import { CarbonSpinner } from './components/carbon/CarbonSpinner';

function Example() {
  return (
    <div className="flex flex-col items-center gap-4">
      <CarbonSpinner size="md" />
      <p className="text-text-02">Loading...</p>
    </div>
  );
}`,
  },
];

export const switchExamples = [
  {
    name: 'Default',
    component: <SwitchDefault />,
    code: `import { CarbonSwitch } from './components/carbon/CarbonSwitch';

function Example() {
  const [checked, setChecked] = React.useState(false);

  return (
    <CarbonSwitch
      label="Enable notifications"
      helperText="Receive alerts for important updates"
      checked={checked}
      onCheckedChange={setChecked}
    />
  );
}`,
  },
  {
    name: 'Sizes',
    component: <SwitchSizes />,
    code: `import { CarbonSwitch } from './components/carbon/CarbonSwitch';

function Example() {
  const [checked1, setChecked1] = React.useState(false);
  const [checked2, setChecked2] = React.useState(true);

  return (
    <div className="space-y-4">
      <CarbonSwitch
        label="Small switch"
        size="sm"
        checked={checked1}
        onCheckedChange={setChecked1}
      />
      <CarbonSwitch
        label="Medium switch"
        size="md"
        checked={checked2}
        onCheckedChange={setChecked2}
      />
    </div>
  );
}`,
  },
  {
    name: 'Disabled',
    component: <SwitchDisabled />,
    code: `import { CarbonSwitch } from './components/carbon/CarbonSwitch';

function Example() {
  return (
    <div className="space-y-4">
      <CarbonSwitch
        label="Disabled (off)"
        disabled
        checked={false}
      />
      <CarbonSwitch
        label="Disabled (on)"
        disabled
        checked={true}
      />
    </div>
  );
}`,
  },
];

export const textareaExamples = [
  {
    name: 'Default',
    component: <TextareaDefault />,
    code: `import { CarbonTextarea } from './components/carbon/CarbonTextarea';

function Example() {
  const [value, setValue] = React.useState('');

  return (
    <CarbonTextarea
      label="Description"
      placeholder="Enter a description..."
      helperText="Provide a detailed description"
      value={value}
      onChange={(e) => setValue(e.target.value)}
    />
  );
}`,
  },
  {
    name: 'With Error',
    component: <TextareaWithError />,
    code: `import { CarbonTextarea } from './components/carbon/CarbonTextarea';

function Example() {
  return (
    <CarbonTextarea
      label="Comments"
      placeholder="Add your comments..."
      error
      errorText="This field is required"
    />
  );
}`,
  },
  {
    name: 'Custom Rows',
    component: <TextareaCustomRows />,
    code: `import { CarbonTextarea } from './components/carbon/CarbonTextarea';

function Example() {
  const [value, setValue] = React.useState('');

  return (
    <CarbonTextarea
      label="Notes"
      placeholder="Add your notes..."
      rows={8}
      value={value}
      onChange={(e) => setValue(e.target.value)}
    />
  );
}`,
  },
];
