import DashboardCards from "../components/DashboardCards";
import SalesChart from "../components/SalesChart";
import AIInsights from "../components/AIInsights";

export default function Dashboard() {
  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-3xl font-semibold">
          Food & Beverage Dashboard
        </h1>
        <p className="text-sm text-gray-400 mt-1">
          Daily performance overview
        </p>
      </div>

      <DashboardCards />
      <SalesChart />
      <AIInsights />
    </div>
  );
}
