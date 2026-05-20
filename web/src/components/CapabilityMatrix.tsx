import type { PortalComparisonRow } from '@/site/types';

interface CapabilityMatrixProps {
  items: PortalComparisonRow[];
  columns: string[];
}

export function CapabilityMatrix({ items, columns }: CapabilityMatrixProps) {
  return (
    <div className="matrix-wrap">
      <table className="matrix">
        <thead>
          <tr>
            <th scope="col">Capability</th>
            {columns.map((column) => (
              <th key={column} scope="col">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.label}>
              <th scope="row">{item.label}</th>
              {item.values.map((value, index) => (
                <td key={`${item.label}:${index}`}>
                  <span className={`matrix__pill matrix__pill--${value}`}>{value}</span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
