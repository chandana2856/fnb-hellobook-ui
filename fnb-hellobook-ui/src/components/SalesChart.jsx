const salesData = [
  { day: "Mon", value: 12000 },
  { day: "Tue", value: 18000 },
  { day: "Wed", value: 15000 },
  { day: "Thu", value: 22000 },
  { day: "Fri", value: 30000 },
  { day: "Sat", value: 42000 },
  { day: "Sun", value: 38000 },
];

export default function SalesChart() {
  const maxValue = Math.max(...salesData.map(d => d.value));

  return (
    <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
      <h2 className="font-semibold mb-6">
        Weekly Sales Overview
      </h2>

      <div className="flex items-end gap-5 h-44">
        {salesData.map((item, i) => (
          <div key={i} className="flex flex-col items-center flex-1">
            <div
              className="w-full rounded-lg bg-indigo-500/80 hover:bg-indigo-500 transition"
              style={{
                height: `${(item.value / maxValue) * 100}%`
              }}
            />
            <span className="text-xs text-gray-400 mt-3">
              {item.day}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
