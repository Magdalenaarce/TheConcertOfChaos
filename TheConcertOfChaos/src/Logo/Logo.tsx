import "./logo.css";
import logoIcon from "../assets/TCC_logofull.svg";
import logoFija from "../assets/TCC_partefija.svg";
import cSvg from "../assets/TCC_C.svg";
import hSvg from "../assets/TCC_H.svg";
import aSvg from "../assets/TCC_A.svg";
import oSvg from "../assets/TCC_O.svg";
import sSvg from "../assets/TCC_S.svg";

export default function Logo() {
  return (
    <div className="logo-wrapper">
      <img src={logoFija} alt="The Concert Of Chaos" className="logo" />

      <div className="chaos-layer">
        <img src={cSvg} alt="C" className="chaos-letter chaos-letter--1" />
        <img src={hSvg} alt="H" className="chaos-letter chaos-letter--2" />
        <img src={aSvg} alt="A" className="chaos-letter chaos-letter--3" />
        <img src={oSvg} alt="O" className="chaos-letter chaos-letter--4" />
        <img src={sSvg} alt="S" className="chaos-letter chaos-letter--5" />
      </div>
    </div>
  );
}
