import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { MultiSelect } from './components/MultiSelect';
import { Illustration } from './components/Illustration';
import { ResultsTable } from './components/ResultsTable';
import { Icons } from './components/Icons';

// Mock Data
const CASE_CATEGORIES_OPTIONS = [
  { id: '1', label: 'NRI' },
  { id: '2', label: 'Corporate' },
  { id: '3', label: 'Retail' },
  { id: '4', label: 'SME' },
];

const CASE_SUB_CATEGORIES_OPTIONS = [
  { id: '1', label: 'Address Update' },
  { id: '2', label: 'Stop Check' },
  { id: '3', label: 'KYC Renewal' },
  { id: '4', label: 'Nominee Change' },
];

const MOCK_RESULTS = [
  {
    id: '1',
    caseCategory: 'NRI',
    caseSubCategory: 'Address Update',
    fieldName: 'Address',
    accessType: 'No Access',
    maskingPreview: 'XXXX XXXX XXXX...XXXX',
  },
  {
    id: '2',
    caseCategory: 'NRI',
    caseSubCategory: 'Address Update',
    fieldName: 'Aadhaar Number',
    accessType: 'No Access',
    maskingPreview: 'XXXX XXXX XXXX',
  },
  {
    id: '3',
    caseCategory: 'NRI',
    caseSubCategory: 'Address Update',
    fieldName: 'Account Number',
    accessType: 'No Access',
    maskingPreview: 'XXXX XXXX XXXX XXXX',
  },
  {
    id: '4',
    caseCategory: 'NRI',
    caseSubCategory: 'Address Update',
    fieldName: 'Related Party',
    accessType: 'No Access',
    maskingPreview: 'XXXXXXXXXX',
  },
  {
    id: '5',
    caseCategory: 'Corporate',
    caseSubCategory: 'Stop Check',
    fieldName: 'Name',
    accessType: 'No Access',
    maskingPreview: 'XXXX XXXXX XXXXX',
  },
  {
    id: '6',
    caseCategory: 'Corporate',
    caseSubCategory: 'Stop Check',
    fieldName: 'DOB',
    accessType: 'No Access',
    maskingPreview: 'XX-XX-XXXX',
  },
  {
    id: '7',
    caseCategory: 'Corporate',
    caseSubCategory: 'Stop Check',
    fieldName: 'Aadhaar Number',
    accessType: 'No Access',
    maskingPreview: 'XXXX XXXX XXXX',
  },
  {
    id: '8',
    caseCategory: 'Corporate',
    caseSubCategory: 'Stop Check',
    fieldName: 'Phone Number',
    accessType: 'No Access',
    maskingPreview: 'XX XXXXX XXXXX',
  },
];

const App = () => {
  // Form State
  const [role, setRole] = useState('Branch Manager');
  const [accessType, setAccessType] = useState('Field Level');
  const [selectedCategories, setSelectedCategories] = useState([
    { id: '1', label: 'NRI' },
    { id: '2', label: 'Corporate' },
  ]);
  const [selectedSubCategories, setSelectedSubCategories] = useState([
    { id: '1', label: 'Address Update' },
    { id: '2', label: 'Stop Check' },
  ]);

  // Search State
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = () => {
    setHasSearched(true);
  };

  const handleClear = () => {
    setRole('');
    setAccessType('Field Level');
    setSelectedCategories([]);
    setSelectedSubCategories([]);
    setHasSearched(false);
  };

  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden font-sans">
      <Sidebar />

      <div className="flex-1 flex flex-col h-full overflow-hidden">
        <Header />

        <main className="flex-1 overflow-auto p-6">
          {/* Breadcrumb */}
          <nav className="text-xs text-blue-500 mb-4 font-medium flex items-center space-x-1">
            <span className="hover:underline cursor-pointer">Home</span>
            <Icons.ChevronRight size={12} className="text-gray-400" />
            <span className="hover:underline cursor-pointer">Admin</span>
            <Icons.ChevronRight size={12} className="text-gray-400" />
            <span className="text-gray-500">Access Control</span>
          </nav>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 min-h-[calc(100vh-140px)] flex flex-col">
            <div className="px-6 py-4 border-b border-gray-100">
              <h1 className="text-lg font-bold text-gray-700">
                Maintain Role Level Access Control
              </h1>
            </div>

            <div className="p-6 bg-gray-50/50 border-b border-gray-100">
              <div className="mb-4 text-xs font-bold text-gray-500 uppercase tracking-wide">
                Search Criteria
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
                <div className="flex flex-col space-y-1">
                  <label className="text-xs font-semibold text-gray-500">
                    Role <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm text-gray-700"
                      placeholder="Enter role"
                    />
                    <Icons.Search
                      className="absolute right-3 top-2.5 text-gray-400"
                      size={16}
                    />
                  </div>
                </div>

                <div className="flex flex-col space-y-1">
                  <label className="text-xs font-semibold text-gray-500">
                    Access Control Type <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <select
                      value={accessType}
                      onChange={(e) => setAccessType(e.target.value)}
                      className="w-full appearance-none border border-gray-300 rounded-md px-3 py-2 text-sm text-gray-700"
                    >
                      <option>Field Level</option>
                      <option>Module Level</option>
                      <option>Data Level</option>
                    </select>
                    <Icons.ChevronDown
                      className="absolute right-3 top-2.5 text-gray-400"
                      size={16}
                    />
                  </div>
                </div>

                <MultiSelect
                  label="Case Category"
                  options={CASE_CATEGORIES_OPTIONS}
                  value={selectedCategories}
                  onChange={setSelectedCategories}
                />

                <MultiSelect
                  label="Case Sub-category"
                  options={CASE_SUB_CATEGORIES_OPTIONS}
                  value={selectedSubCategories}
                  onChange={setSelectedSubCategories}
                />
              </div>

              <div className="flex justify-end items-center mt-8 space-x-4">
                <button
                  className="text-sm font-medium text-blue-600"
                  onClick={handleClear}
                >
                  Clear
                </button>
                <button
                  onClick={handleSearch}
                  className="bg-[#1976D2] text-white text-sm font-medium px-6 py-2 rounded"
                >
                  Search
                </button>
              </div>
            </div>

            <div className="flex-1 flex flex-col min-h-[400px]">
              {!hasSearched ? (
                <div className="flex-1 flex items-center justify-center">
                  <Illustration />
                </div>
              ) : (
                <div className="flex-1 p-6 bg-white">
                  <ResultsTable data={MOCK_RESULTS} />
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
