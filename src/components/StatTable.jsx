// components/StatTable.jsx
const StatTable = ({ value, label }) => {
  return (
    <div className="bg-gray-100 dark:bg-[#111827] text-center p-6 rounded-lg shadow">
      <div className="text-3xl font-mono font-semibold text-blue-500 mb-1">{value}</div>
      <div className="text-sm text-gray-600 dark:text-gray-300">{label}</div>
    </div>
  );
};

export default StatTable;
