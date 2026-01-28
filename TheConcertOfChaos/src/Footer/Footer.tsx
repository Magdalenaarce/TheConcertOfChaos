import LogoVdk from "../LogoVdk/LogoVdk";
import "../App.css";

export default function Footer() {
  return (
    <div className="footer__wrapper">
      <div className="copyright">
        Copyright c 2025 Vodakov - All rights reserved
      </div>
      <div className="logoVdkv">
        <LogoVdk />
      </div>
      <div className="footer__buttons">
        <div className="item">contact</div>
        <div className="item">Newsletter</div>
        <div className="item">About TCC</div>
        <div className="item">Terms and Conditions</div>
        <div className="item">Imprint</div>
      </div>
    </div>
  );
}
