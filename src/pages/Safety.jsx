import { useMemo, useState } from "react";
import SafetyCard from "../components/SafetyCard";

export default function Safety() {
  const [filter, setFilter] = useState("All");

  // 📊 DATA (Replace with API later)
  const safetyData = [
    { area: "Sector 15", risk: "Low", score: 85 },
    { area: "Highway Road", risk: "Medium", score: 60 },
    { area: "Old City", risk: "High", score: 30 },
    { area: "Market Area", risk: "Medium", score: 55 },
  ];

  // 🧠 SORT + FILTER
  const processedData = useMemo(() => {
    const priority = { High: 1, Medium: 2, Low: 3 };

    let data = [...safetyData];

    // FILTER
    if (filter !== "All") {
      data = data.filter((item) => item.risk === filter);
    }

    // SORT (High risk first)
    return data.sort((a, b) => {
      if (priority[a.risk] !== priority[b.risk]) {
        return priority[a.risk] - priority[b.risk];
      }
      return a.score - b.score; // lower score = worse
    });
  }, [filter]);

  // 🎯 CLICK HANDLER
  const handleView = (data) => {
    console.log("Selected Area:", data);
    // later → navigate to map / details page
  };

  return (
    <div className="min-h-screen bg-gray-800 p-4">

      {/* HEADER */}
      <h1 className="text-2xl font-bold mb-4">
        Area Safety Analysis
      </h1>

      {/* FILTER */}
      <div className="flex gap-2 mb-4">
        {["All", "High", "Medium", "Low"].map((type) => (
          <button
            key={type}
            onClick={() => setFilter(type)}
            className={`px-3 py-1 rounded-full text-sm ${
              filter === type
                ? "bg-red-600 text-white"
                : "bg-black border"
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      {/* LIST */}
      <div className="space-y-3">
        {processedData.length > 0 ? (
          processedData.map((item, index) => (
            <SafetyCard
              key={index}
              data={item}
              onView={handleView}
            />
          ))
        ) : (
          <p className="text-center text-gray-500 mt-10">
            No data available
          </p>
        )}
      </div>

    </div>
  );
}