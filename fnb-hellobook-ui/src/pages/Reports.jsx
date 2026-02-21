import { FaFileAlt } from "react-icons/fa";

const reports = [
  "Daily Sales Summary",
  "Top Selling Dishes",
  "Peak Hour Analysis",
  "GST Summary",
  "Wastage Report",
];

export default function Reports() {
  return (
    <div className="p-8">
      <div className="mb-6">
        <h1 className="text-3xl font-semibold">
          Restaurant Reports
        </h1>
        <p className="text-sm text-gray-400 mt-1">
          Operational and compliance insights
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {reports.map((report, i) => (
          <div
            key={i}
            className="bg-gray-900 p-5 rounded-2xl border border-gray-800 hover:border-indigo-500 transition cursor-pointer flex items-center gap-4"
          >
            <FaFileAlt className="text-indigo-400" />
            <span>{report}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
