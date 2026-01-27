import "../App.css";
import LandingLayout from "../LandingLayout";
import Logo from "../Logo/Logo";
import Tower from "../Tower/Tower";
import "@fontsource/Poppins";
import Ship from "../Ship/Ship";

function Landing() {
  return (
    <div className="hero">
      <div className="fog" />
      <LandingLayout>
        <Logo />
        <Tower />
        <Ship />
      </LandingLayout>
    </div>
  );
}

export default Landing;
