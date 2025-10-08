import React from 'react';
import { 
  CarbonDataTable, 
  CarbonDataTableHeader, 
  CarbonDataTableBody,
  CarbonDataTableRow,
  CarbonDataTableHead,
  CarbonDataTableCell
} from '../carbon/CarbonDataTable';

export interface PropDefinition {
  name: string;
  type: string;
  default?: string;
  description: string;
  required?: boolean;
}

export interface PropsTableProps {
  props: PropDefinition[];
}

export const PropsTable: React.FC<PropsTableProps> = ({ props }) => {
  return (
    <div className="mt-[var(--spacing-07)]">
      <h4 className="mb-[var(--spacing-04)] text-text-01">Props</h4>
      <CarbonDataTable zebra>
        <CarbonDataTableHeader>
          <CarbonDataTableRow>
            <CarbonDataTableHead>Name</CarbonDataTableHead>
            <CarbonDataTableHead>Type</CarbonDataTableHead>
            <CarbonDataTableHead>Default</CarbonDataTableHead>
            <CarbonDataTableHead>Description</CarbonDataTableHead>
          </CarbonDataTableRow>
        </CarbonDataTableHeader>
        <CarbonDataTableBody zebra>
          {props.map((prop) => (
            <CarbonDataTableRow key={prop.name}>
              <CarbonDataTableCell>
                <code className="text-link-01">
                  {prop.name}
                  {prop.required && <span className="text-support-error ml-1">*</span>}
                </code>
              </CarbonDataTableCell>
              <CarbonDataTableCell>
                <code className="text-text-02 text-xs">{prop.type}</code>
              </CarbonDataTableCell>
              <CarbonDataTableCell>
                {prop.default ? (
                  <code className="text-text-02 text-xs">{prop.default}</code>
                ) : (
                  <span className="text-text-03">—</span>
                )}
              </CarbonDataTableCell>
              <CarbonDataTableCell>{prop.description}</CarbonDataTableCell>
            </CarbonDataTableRow>
          ))}
        </CarbonDataTableBody>
      </CarbonDataTable>
    </div>
  );
};
