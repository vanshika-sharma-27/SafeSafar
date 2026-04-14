export default function SOSButton() {
  const handleSOS = () => {
    alert("🚨 SOS Triggered!");

    // Future: send API + location
  };

  return (
    <button
      onClick={handleSOS}
      className="fixed bottom-20 right-5 bg-red-600 text-white px-6 py-3 rounded-full shadow-lg"
    >
      SOS
    </button>
  );
}