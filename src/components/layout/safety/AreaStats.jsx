export default function AreaStats({ score }) {
  let color = "green";

  if (score < 50) color = "red";
  else if (score < 75) color = "yellow";

  return (
    <div className={`p-3 rounded bg-${color}-200`}>
      <h3>Safety Score: {score}</h3>
    </div>
  );
}