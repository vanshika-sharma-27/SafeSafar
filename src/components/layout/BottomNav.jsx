import { Link } from "react-router-dom";

const BottomNav = () => {
  return (
    <div className="h-14 bg-white shadow flex justify-around items-center">

      <Link to="/home">Home</Link>
      <Link to="/routes">Routes</Link>
      <Link to="/safety">Safety</Link>
      <Link to="/profile">Profile</Link>

    </div>
  );
};

export default BottomNav;