import { useNavigate } from "react-router-dom";
import { useMemo } from "react";

export default function Routes() {
  const navigate = useNavigate();

  const routes = [
    { id: 1, name: "SecureWay", time: 15, safety: "High" },
    { id: 2, name: "Fast But Less Secure", time: 12, safety: "Medium" },
    { id: 3, name: "High Risk ", time: 18, safety: "Low" },
  ];

  // ✅ SORT LOGIC (SAFE + FAST)
  const sortedRoutes = useMemo(() => {
    const priority = { High: 1, Medium: 2, Low: 3 };

    return [...routes].sort((a, b) => {
      if (priority[a.safety] !== priority[b.safety]) {
        return priority[a.safety] - priority[b.safety];
      }
      return a.time - b.time;
    });
  }, [routes]);

  // ✅ NAVIGATION
  const handleSelect = (route) => {
    navigate("/navigation", { state: route });
  };

  // ✅ COLOR SYSTEM
  const getSafetyColor = (safety) => {
    switch (safety) {
      case "High":
        return "bg-green-500 text-white";
      case "Medium":
        return "bg-yellow-400 text-black";
      case "Low":
        return "bg-red-500 text-white";
      default:
        return "bg-gray-500 text-white";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-white p-4">

      {/* HEADER */}
      <h1 className="text-2xl font-bold mb-6">Select Safe Route</h1>

      {/* ROUTES */}
      <div className="space-y-4">
        {sortedRoutes.map((route, index) => (
          <div
            key={route.id}
            role="button"
            tabIndex={0}
            onClick={() => handleSelect(route)}
            onKeyDown={(e) => e.key === "Enter" && handleSelect(route)}
            className={`p-4 rounded-xl shadow cursor-pointer transition-all duration-200 
              hover:scale-[1.02] hover:bg-gray-800
              ${index === 0 ? "border-2 border-green-500 bg-gray-800" : "bg-gray-900"}`}
          >
            {/* TOP ROW */}
            <div className="flex justify-between items-center">
              <h2 className="font-semibold text-lg">{route.name}</h2>

              <span
                className={`text-xs px-3 py-1 rounded-full ${getSafetyColor(route.safety)}`}
              >
                {route.safety}
              </span>
            </div>

            {/* DETAILS */}
            <div className="flex justify-between mt-3 text-sm text-gray-400">
              <p>⏱ {route.time} min</p>

              {index === 0 && (
                <p className="text-green-400 font-semibold">
                  Recommended ✔
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}