import Navbar from "../components/layout/Navbar";
import BottomNav from "../components/layout/BottomNav";
import MapView from "../components/map/MapView";
import SOSButton from "../components/sos/SOSButton";
import SafetyScore from "../components/safety/SafetyScore";

const Home = () => {
  return (
    <div className="h-screen flex flex-col bg-gray-50">

      {/* Top Navbar */}
      <Navbar />

      {/* Main Content */}
      <div className="flex-1 relative">

        {/* Map Section */}
        <MapView />

        {/* Overlay Cards */}
        <div className="absolute top-4 left-4 right-4 space-y-3">

          {/* Safety Score */}
          <SafetyScore />

        </div>

        {/* SOS Button Floating */}
        <div className="absolute bottom-20 right-4">
          <SOSButton />
        </div>

      </div>

      {/* Bottom Navigation */}
      <BottomNav />

    </div>
  );
};

export default Home;