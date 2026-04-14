export default function SafetyCard({ data }) {
  const getColor = () => {
    if (data.risk === "Low") return "text-green-600";
    if (data.risk === "Medium") return "text-yellow-600";
    return "text-red-600";
  };

  return (
    <div className="bg-white p-4 rounded-xl shadow mb-3">
      <h3 className="font-bold">{data.area}</h3>
      <p className={`font-semibold ${getColor()}`}>
        {data.risk} Risk
      </p>
      <p className="text-sm text-gray-600">
        Safety Score: {data.score}/100
      </p>
    </div>
  );
}