import "../App.css";
import LandingLayout from "../LandingLayout";
import Logo from "../Logo/Logo";
import TowerElement from "../Tower/Tower";
import Ship from "../Ship/Ship";
import Piano from "../Piano/Piano";
import { useNavigate } from "react-router-dom";

function Landing() {
  const navigate = useNavigate();
  return (
    <div className="hero">
      {/* onClick={() => navigate("/Tower")}*/}
      <div className="fog" />
      <Piano />
    </div>
  );
}

export default Landing;
