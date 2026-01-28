import "../App.css";
import LandingLayout from "../LandingLayout";
import Logo from "../Logo/Logo";
import TowerElement from "../Tower/Tower";
import Ship from "../Ship/Ship";
import Footer from "../Footer/Footer";

function Tower() {
  return (
    <div className="hero">
      <div className="fog" />
      <LandingLayout>
        <Logo />
        <TowerElement />
        <Ship />
        <Footer />
      </LandingLayout>
    </div>
  );
}

export default Tower;
