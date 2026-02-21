import { FaRupeeSign, FaUtensils, FaStar, FaChartLine } from "react-icons/fa";

const data = [
  {
    title: "Today's Sales",
    value: "48,200",
    icon: FaRupeeSign,
  },
  {
    title: "Orders",
    value: "132",
    icon: FaUtensils,
  },
  {
    title: "Top Dish",
    value: "Paneer Butter Masala",
    icon: FaStar,
  },
  {
    title: "Net Profit",
    value: "12,450",
    icon: FaChartLine,
  },
];

export default function DashboardCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {data.map((item, i) => {
        const Icon = item.icon;
        return (
          <div
            key={i}
            className="bg-gray-900 rounded-2xl p-5 border border-gray-800 hover:border-indigo-500 transition"
          >
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm text-gray-400">
                {item.title}
              </p>
              <Icon className="text-indigo-400" size={18} />
            </div>

            <p className="text-2xl font-semibold">
              ₹{item.value}
            </p>
          </div>
        );
      })}
    </div>
  );
}
