import shipSvg from "../assets/TCC_ShipXD.svg";

export default function Ship() {
  return (
    <div className="ship-wrapper">
      <img src={shipSvg} alt="Ship" className="ship" />
    </div>
  );
}
