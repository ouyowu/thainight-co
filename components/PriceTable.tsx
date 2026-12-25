import type { ReactNode } from "react";

type PriceTableProps = {
  caption?: string;
  headers: string[];
  rows: ReactNode[][];
};

export function PriceTable({ caption, headers, rows }: PriceTableProps) {
  return (
    <div className="board max-w-full overflow-x-auto">
      <table className="w-full table-fixed border-collapse text-left text-sm">
        {caption ? <caption className="sr-only">{caption}</caption> : null}
        <thead>
          <tr>
            {headers.map((header) => (
              <th
                key={header}
                scope="col"
                className="board-label border-b border-dashed border-white/25 px-2 py-2 font-semibold break-words sm:px-3 sm:py-2.5"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {row.map((cell, index) => (
                <td
                  key={`${rowIndex}-${index}`}
                  className="border-b border-dashed border-white/15 px-2 py-2 align-top break-words text-white sm:px-3 sm:py-2.5"
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
