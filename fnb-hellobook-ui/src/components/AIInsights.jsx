import {
  FaArrowUp,
  FaExclamationTriangle,
  FaLightbulb
} from "react-icons/fa";

export default function AIInsights() {
  return (
    <div className="rounded-2xl p-6 bg-linear-to-br from-indigo-600 to-purple-700">
      <h2 className="font-semibold mb-4">
        AI Insights
      </h2>

      <ul className="text-sm space-y-3">
        <li className="flex items-center gap-3">
          <FaArrowUp />
          Weekend sales expected to increase by 18%
        </li>
        <li className="flex items-center gap-3">
          <FaExclamationTriangle />
          Low stock detected for Paneer and Cheese
        </li>
        <li className="flex items-center gap-3">
          <FaLightbulb />
          Veg Biryani shows highest profit margin
        </li>
      </ul>
    </div>
  );
}
