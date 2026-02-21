import Dashboard from "./pages/Dashboard";
import Reports from "./pages/Reports";

export default function App() {
  return (
    <div className="bg-gray-950 min-h-screen text-gray-100">
      <div className="max-w-7xl mx-auto">
        <Dashboard />
        <Reports />
      </div>
    </div>
  );
}
