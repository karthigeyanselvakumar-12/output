import React from 'react';
import { Icons } from './Icons';

export const ResultsTable = ({ data }) => {
  return (
    <div className="w-full bg-white rounded-lg border border-gray-200 mt-4">
      {/* Table Section Header */}
      <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center bg-gray-50/50">
        <h2 className="text-base font-bold text-gray-700">Access Controls</h2>
        <button className="text-gray-400 hover:text-blue-600 transition-colors">
          <Icons.Filter size={18} />
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                Case Category
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                Case Sub-category
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                Field Name
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                Access Type
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                Masking Preview
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {data.map((row) => (
              <tr key={row.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 font-medium">
                  {row.caseCategory}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                  {row.caseSubCategory}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                  {row.fieldName}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                  {row.accessType}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 font-mono tracking-wide">
                  {row.maskingPreview}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-left text-sm font-medium">
                  <div className="flex items-center space-x-4">
                    <button className="text-blue-500 hover:text-blue-700 transition-colors" title="View">
                      <Icons.Eye size={18} />
                    </button>
                    <button className="text-blue-500 hover:text-blue-700 transition-colors" title="Edit">
                      <Icons.SquarePen size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};