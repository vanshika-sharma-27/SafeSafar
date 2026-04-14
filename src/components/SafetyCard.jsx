import { FaMapMarkerAlt, FaExclamationTriangle } from "react-icons/fa";

export default function SafetyCard({ data = {}, onView }) {
  const { area = "Unknown Area", risk = "Low", score = 0 } = data;

  // 🎨 RISK CONFIG
  const getStyles = () => {
    switch (risk) {
      case "Low":
        return {
          text: "text-green-600",
          bg: "bg-green-100",
          badge: "bg-green-500",
        };
      case "Medium":
        return {
          text: "text-yellow-600",
          bg: "bg-yellow-100",
          badge: "bg-yellow-500",
        };
      case "High":
        return {
          text: "text-red-600",
          bg: "bg-red-100",
          badge: "bg-red-500",
        };
      default:
        return {
          text: "text-gray-600",
          bg: "bg-gray-100",
          badge: "bg-gray-500",
        };
    }
  };

  const styles = getStyles();

  return (
    <div
      className={`p-4 rounded-2xl shadow-md ${styles.bg} transition hover:shadow-lg`}
    >
      {/* HEADER */}
      <div className="flex justify-between items-center">

        {/* ✅ AREA NAME COLOR FIX */}
        <h3 className={`font-semibold flex items-center gap-2 ${styles.text}`}>
          <FaMapMarkerAlt />
          {area}
        </h3>

        {/* RISK BADGE */}
        <span
          className={`text-white text-xs px-2 py-1 rounded-full ${styles.badge}`}
        >
          {risk}
        </span>
      </div>

      {/* SCORE */}
      <div className="mt-3">
        <p className={`text-sm font-medium ${styles.text}`}>
          Safety Score: {score}/100
        </p>

        {/* PROGRESS BAR */}
        <div className="w-full bg-gray-200 h-2 rounded mt-1">
          <div
            className={`h-2 rounded ${styles.badge}`}
            style={{ width: `${score}%` }}
          ></div>
        </div>
      </div>

      {/* WARNING */}
      {risk === "High" && (
        <p className="mt-2 text-xs text-red-600 flex items-center gap-1">
          <FaExclamationTriangle />
          High risk area. Stay alert.
        </p>
      )}

      {/* ACTION BUTTON */}
      <button
        onClick={() => onView?.(data)}
        className="mt-3 w-full bg-gray-900 text-white py-2 rounded-lg text-sm"
      >
        View Details
      </button>
    </div>
  );
}