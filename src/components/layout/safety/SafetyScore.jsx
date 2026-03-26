const SafetyScore = () => {
  return (
    <div className="bg-white p-4 rounded-lg shadow">

      <h3 className="text-sm text-gray-500">Safety Score</h3>

      <div className="flex items-center justify-between mt-2">

        <span className="text-2xl font-bold text-green-600">
          82%
        </span>

        <span className="text-sm text-gray-400">
          Safe Area
        </span>

      </div>

    </div>
  );
};

export default SafetyScore;