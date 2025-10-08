import React, { useState } from 'react';
import { CarbonRadioGroup } from '../carbon/CarbonRadioGroup';
import { CarbonToggle } from '../carbon/CarbonToggle';
import { CarbonToggleGroup, CarbonToggleGroupItem } from '../carbon/CarbonToggleGroup';
import { CarbonInputGroup } from '../carbon/CarbonInputGroup';
import { Bold, Italic, Underline, AlignLeft, AlignCenter, AlignRight, Search, DollarSign, Mail, Lock } from 'lucide-react';

// Radio Group Example Components
const RadioGroupDefault = () => {
  const [value, setValue] = useState('option1');
  return (
    <div className="w-80">
      <CarbonRadioGroup
        label="Select an option"
        value={value}
        onValueChange={setValue}
        options={[
          { value: 'option1', label: 'Option 1' },
          { value: 'option2', label: 'Option 2' },
          { value: 'option3', label: 'Option 3' },
        ]}
      />
    </div>
  );
};

const RadioGroupWithHelper = () => {
  const [value, setValue] = useState('basic');
  return (
    <div className="w-80">
      <CarbonRadioGroup
        label="Choose a plan"
        helperText="Select the plan that works best for you"
        value={value}
        onValueChange={setValue}
        options={[
          { 
            value: 'basic', 
            label: 'Basic', 
            helperText: 'Essential features for individuals' 
          },
          { 
            value: 'pro', 
            label: 'Professional', 
            helperText: 'Advanced features for teams' 
          },
          { 
            value: 'enterprise', 
            label: 'Enterprise', 
            helperText: 'Custom solutions for organizations' 
          },
        ]}
      />
    </div>
  );
};

const RadioGroupHorizontal = () => {
  const [value, setValue] = useState('yes');
  return (
    <div className="w-80">
      <CarbonRadioGroup
        label="Enable notifications?"
        orientation="horizontal"
        value={value}
        onValueChange={setValue}
        options={[
          { value: 'yes', label: 'Yes' },
          { value: 'no', label: 'No' },
        ]}
      />
    </div>
  );
};

const RadioGroupDisabled = () => {
  const [value, setValue] = useState('standard');
  return (
    <div className="w-80">
      <CarbonRadioGroup
        label="Shipping method"
        value={value}
        onValueChange={setValue}
        options={[
          { value: 'standard', label: 'Standard (5-7 days)' },
          { value: 'express', label: 'Express (2-3 days)', disabled: true },
          { value: 'overnight', label: 'Overnight', disabled: true },
        ]}
      />
    </div>
  );
};

// Toggle Example Components
const ToggleDefault = () => (
  <CarbonToggle aria-label="Toggle bold">
    <Bold className="h-4 w-4" />
  </CarbonToggle>
);

const ToggleSizes = () => (
  <div className="flex items-center gap-4">
    <CarbonToggle size="sm" aria-label="Small">
      <Italic className="h-3 w-3" />
    </CarbonToggle>
    <CarbonToggle size="md" aria-label="Medium">
      <Italic className="h-4 w-4" />
    </CarbonToggle>
    <CarbonToggle size="lg" aria-label="Large">
      <Italic className="h-5 w-5" />
    </CarbonToggle>
  </div>
);

const ToggleWithText = () => (
  <CarbonToggle aria-label="Toggle italic">
    Italic
  </CarbonToggle>
);

// Toggle Group Example Components
const ToggleGroupSingle = () => {
  const [value, setValue] = useState('left');
  return (
    <CarbonToggleGroup 
      type="single" 
      value={value} 
      onValueChange={setValue}
      label="Text alignment"
    >
      <CarbonToggleGroupItem value="left" aria-label="Align left">
        <AlignLeft className="h-4 w-4" />
      </CarbonToggleGroupItem>
      <CarbonToggleGroupItem value="center" aria-label="Align center">
        <AlignCenter className="h-4 w-4" />
      </CarbonToggleGroupItem>
      <CarbonToggleGroupItem value="right" aria-label="Align right">
        <AlignRight className="h-4 w-4" />
      </CarbonToggleGroupItem>
    </CarbonToggleGroup>
  );
};

const ToggleGroupMultiple = () => {
  const [value, setValue] = useState(['bold']);
  return (
    <CarbonToggleGroup 
      type="multiple" 
      value={value} 
      onValueChange={setValue}
      label="Text formatting"
    >
      <CarbonToggleGroupItem value="bold" aria-label="Bold">
        <Bold className="h-4 w-4" />
      </CarbonToggleGroupItem>
      <CarbonToggleGroupItem value="italic" aria-label="Italic">
        <Italic className="h-4 w-4" />
      </CarbonToggleGroupItem>
      <CarbonToggleGroupItem value="underline" aria-label="Underline">
        <Underline className="h-4 w-4" />
      </CarbonToggleGroupItem>
    </CarbonToggleGroup>
  );
};

const ToggleGroupText = () => {
  const [value, setValue] = useState('day');
  return (
    <CarbonToggleGroup 
      type="single" 
      value={value} 
      onValueChange={setValue}
      label="View mode"
    >
      <CarbonToggleGroupItem value="day">Day</CarbonToggleGroupItem>
      <CarbonToggleGroupItem value="week">Week</CarbonToggleGroupItem>
      <CarbonToggleGroupItem value="month">Month</CarbonToggleGroupItem>
    </CarbonToggleGroup>
  );
};

// Input Group Example Components
const InputGroupPrefix = () => {
  const [value, setValue] = useState('');
  return (
    <div className="w-80">
      <CarbonInputGroup
        label="Search"
        placeholder="Search..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
        prefix={<Search className="h-4 w-4" />}
      />
    </div>
  );
};

const InputGroupSuffix = () => {
  const [value, setValue] = useState('');
  return (
    <div className="w-80">
      <CarbonInputGroup
        label="Website"
        placeholder="mysite"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        suffix=".com"
      />
    </div>
  );
};

const InputGroupCurrency = () => {
  const [value, setValue] = useState('');
  return (
    <div className="w-80">
      <CarbonInputGroup
        label="Price"
        placeholder="0.00"
        type="number"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        prefix={<DollarSign className="h-4 w-4" />}
        helperText="Enter the price in USD"
      />
    </div>
  );
};

const InputGroupEmail = () => {
  const [value, setValue] = useState('');
  return (
    <div className="w-80">
      <CarbonInputGroup
        label="Email address"
        placeholder="you@example.com"
        type="email"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        prefix={<Mail className="h-4 w-4" />}
      />
    </div>
  );
};

// Export examples
export const radioGroupExamples = [
  {
    name: 'Default',
    component: <RadioGroupDefault />,
    code: `import { CarbonRadioGroup } from './components/carbon/CarbonRadioGroup';

function Example() {
  const [value, setValue] = React.useState('option1');

  return (
    <CarbonRadioGroup
      label="Select an option"
      value={value}
      onValueChange={setValue}
      options={[
        { value: 'option1', label: 'Option 1' },
        { value: 'option2', label: 'Option 2' },
        { value: 'option3', label: 'Option 3' },
      ]}
    />
  );
}`,
  },
  {
    name: 'With Helper Text',
    component: <RadioGroupWithHelper />,
    code: `import { CarbonRadioGroup } from './components/carbon/CarbonRadioGroup';

function Example() {
  const [value, setValue] = React.useState('basic');

  return (
    <CarbonRadioGroup
      label="Choose a plan"
      helperText="Select the plan that works best for you"
      value={value}
      onValueChange={setValue}
      options={[
        { 
          value: 'basic', 
          label: 'Basic', 
          helperText: 'Essential features for individuals' 
        },
        { 
          value: 'pro', 
          label: 'Professional', 
          helperText: 'Advanced features for teams' 
        },
        { 
          value: 'enterprise', 
          label: 'Enterprise', 
          helperText: 'Custom solutions for organizations' 
        },
      ]}
    />
  );
}`,
  },
  {
    name: 'Horizontal',
    component: <RadioGroupHorizontal />,
    code: `import { CarbonRadioGroup } from './components/carbon/CarbonRadioGroup';

function Example() {
  const [value, setValue] = React.useState('yes');

  return (
    <CarbonRadioGroup
      label="Enable notifications?"
      orientation="horizontal"
      value={value}
      onValueChange={setValue}
      options={[
        { value: 'yes', label: 'Yes' },
        { value: 'no', label: 'No' },
      ]}
    />
  );
}`,
  },
  {
    name: 'With Disabled',
    component: <RadioGroupDisabled />,
    code: `import { CarbonRadioGroup } from './components/carbon/CarbonRadioGroup';

function Example() {
  const [value, setValue] = React.useState('standard');

  return (
    <CarbonRadioGroup
      label="Shipping method"
      value={value}
      onValueChange={setValue}
      options={[
        { value: 'standard', label: 'Standard (5-7 days)' },
        { value: 'express', label: 'Express (2-3 days)', disabled: true },
        { value: 'overnight', label: 'Overnight', disabled: true },
      ]}
    />
  );
}`,
  },
];

export const toggleExamples = [
  {
    name: 'Default',
    component: <ToggleDefault />,
    code: `import { CarbonToggle } from './components/carbon/CarbonToggle';
import { Bold } from 'lucide-react';

function Example() {
  return (
    <CarbonToggle aria-label="Toggle bold">
      <Bold className="h-4 w-4" />
    </CarbonToggle>
  );
}`,
  },
  {
    name: 'Sizes',
    component: <ToggleSizes />,
    code: `import { CarbonToggle } from './components/carbon/CarbonToggle';
import { Italic } from 'lucide-react';

function Example() {
  return (
    <div className="flex items-center gap-4">
      <CarbonToggle size="sm" aria-label="Small">
        <Italic className="h-3 w-3" />
      </CarbonToggle>
      <CarbonToggle size="md" aria-label="Medium">
        <Italic className="h-4 w-4" />
      </CarbonToggle>
      <CarbonToggle size="lg" aria-label="Large">
        <Italic className="h-5 w-5" />
      </CarbonToggle>
    </div>
  );
}`,
  },
  {
    name: 'With Text',
    component: <ToggleWithText />,
    code: `import { CarbonToggle } from './components/carbon/CarbonToggle';

function Example() {
  return (
    <CarbonToggle aria-label="Toggle italic">
      Italic
    </CarbonToggle>
  );
}`,
  },
];

export const toggleGroupExamples = [
  {
    name: 'Single Selection',
    component: <ToggleGroupSingle />,
    code: `import { CarbonToggleGroup, CarbonToggleGroupItem } from './components/carbon/CarbonToggleGroup';
import { AlignLeft, AlignCenter, AlignRight } from 'lucide-react';

function Example() {
  const [value, setValue] = React.useState('left');

  return (
    <CarbonToggleGroup 
      type="single" 
      value={value} 
      onValueChange={setValue}
      label="Text alignment"
    >
      <CarbonToggleGroupItem value="left" aria-label="Align left">
        <AlignLeft className="h-4 w-4" />
      </CarbonToggleGroupItem>
      <CarbonToggleGroupItem value="center" aria-label="Align center">
        <AlignCenter className="h-4 w-4" />
      </CarbonToggleGroupItem>
      <CarbonToggleGroupItem value="right" aria-label="Align right">
        <AlignRight className="h-4 w-4" />
      </CarbonToggleGroupItem>
    </CarbonToggleGroup>
  );
}`,
  },
  {
    name: 'Multiple Selection',
    component: <ToggleGroupMultiple />,
    code: `import { CarbonToggleGroup, CarbonToggleGroupItem } from './components/carbon/CarbonToggleGroup';
import { Bold, Italic, Underline } from 'lucide-react';

function Example() {
  const [value, setValue] = React.useState(['bold']);

  return (
    <CarbonToggleGroup 
      type="multiple" 
      value={value} 
      onValueChange={setValue}
      label="Text formatting"
    >
      <CarbonToggleGroupItem value="bold" aria-label="Bold">
        <Bold className="h-4 w-4" />
      </CarbonToggleGroupItem>
      <CarbonToggleGroupItem value="italic" aria-label="Italic">
        <Italic className="h-4 w-4" />
      </CarbonToggleGroupItem>
      <CarbonToggleGroupItem value="underline" aria-label="Underline">
        <Underline className="h-4 w-4" />
      </CarbonToggleGroupItem>
    </CarbonToggleGroup>
  );
}`,
  },
  {
    name: 'With Text',
    component: <ToggleGroupText />,
    code: `import { CarbonToggleGroup, CarbonToggleGroupItem } from './components/carbon/CarbonToggleGroup';

function Example() {
  const [value, setValue] = React.useState('day');

  return (
    <CarbonToggleGroup 
      type="single" 
      value={value} 
      onValueChange={setValue}
      label="View mode"
    >
      <CarbonToggleGroupItem value="day">Day</CarbonToggleGroupItem>
      <CarbonToggleGroupItem value="week">Week</CarbonToggleGroupItem>
      <CarbonToggleGroupItem value="month">Month</CarbonToggleGroupItem>
    </CarbonToggleGroup>
  );
}`,
  },
];

export const inputGroupExamples = [
  {
    name: 'With Prefix Icon',
    component: <InputGroupPrefix />,
    code: `import { CarbonInputGroup } from './components/carbon/CarbonInputGroup';
import { Search } from 'lucide-react';

function Example() {
  const [value, setValue] = React.useState('');

  return (
    <CarbonInputGroup
      label="Search"
      placeholder="Search..."
      value={value}
      onChange={(e) => setValue(e.target.value)}
      prefix={<Search className="h-4 w-4" />}
    />
  );
}`,
  },
  {
    name: 'With Suffix Text',
    component: <InputGroupSuffix />,
    code: `import { CarbonInputGroup } from './components/carbon/CarbonInputGroup';

function Example() {
  const [value, setValue] = React.useState('');

  return (
    <CarbonInputGroup
      label="Website"
      placeholder="mysite"
      value={value}
      onChange={(e) => setValue(e.target.value)}
      suffix=".com"
    />
  );
}`,
  },
  {
    name: 'Currency',
    component: <InputGroupCurrency />,
    code: `import { CarbonInputGroup } from './components/carbon/CarbonInputGroup';
import { DollarSign } from 'lucide-react';

function Example() {
  const [value, setValue] = React.useState('');

  return (
    <CarbonInputGroup
      label="Price"
      placeholder="0.00"
      type="number"
      value={value}
      onChange={(e) => setValue(e.target.value)}
      prefix={<DollarSign className="h-4 w-4" />}
      helperText="Enter the price in USD"
    />
  );
}`,
  },
  {
    name: 'Email',
    component: <InputGroupEmail />,
    code: `import { CarbonInputGroup } from './components/carbon/CarbonInputGroup';
import { Mail } from 'lucide-react';

function Example() {
  const [value, setValue] = React.useState('');

  return (
    <CarbonInputGroup
      label="Email address"
      placeholder="you@example.com"
      type="email"
      value={value}
      onChange={(e) => setValue(e.target.value)}
      prefix={<Mail className="h-4 w-4" />}
    />
  );
}`,
  },
];
