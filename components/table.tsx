"use client";

import { ReactNode } from "react";

type TableProps = {
  headers: string[];
  rows: ReactNode[][];
};

export default function Table({ headers, rows }: TableProps) {
  return (
    <div className="card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-50">
            <tr>
              {headers.map((header) => (
                <th
                  key={header}
                  scope="col"
                  className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-600"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {rows.map((row, idx) => (
              <tr key={idx} className="hover:bg-slate-50">
                {row.map((cell, cellIdx) => (
                  <td
                    key={cellIdx}
                    className="whitespace-nowrap px-4 py-3 text-sm text-slate-800"
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
