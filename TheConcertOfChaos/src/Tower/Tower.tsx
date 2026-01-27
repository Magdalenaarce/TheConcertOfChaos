import tower from "../assets/TCC_TowerCrop.svg";
import { useNavigate } from "react-router-dom";
export default function Tower() {
  const navigate = useNavigate();
  return (
    <div className="tower-wrapper">
      <img className="tower" src={tower} alt="Tower" />
      <div className="observatory" onClick={() => navigate("/observatory")}>
        <svg
          className="observatoryRed"
          id="Layer_2"
          data-name="Layer 2"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 357.15 823.94"
        >
          <defs></defs>
          <g id="Layer_1-2" data-name="Layer 1">
            <path
              className="cls-2"
              d="M247.57,189.8h0s1.87,0,1.87,0l-1.87-8.2v-73.65l1.86-16.27h.01v-.06s0-.06,0-.06h-.01l-1.86-16.27v-12.07l1.87-16.4-1.87-16.4-1.08,9.46c-1.92-7.47-6.26-13.82-12.04-17.99l-1.86-16.28-1.86,16.28c-5.78,4.17-10.12,10.52-12.04,17.99l-1.08-9.46-1.87,16.4,1.87,16.4v12.07l-1.86,16.27h-.01v.06s0,.06,0,.06h.01l.62,5.45,1.24,10.82v37.74h0v35.91l-1.08,4.74-.04.17-.75,3.28h1.87s-.22,0-.22,0h-1.65v16.86h0v40.65h0s0,0,0,0h0s.12.12.12.12l17.49,17.94,2.2-18.06h0s2.48,20.32,2.48,20.32h-4.53,0s2.05,0,2.05,0h2.48v102.1l9.53-13.81v-100.29l1.87-8.2h0v-57.63h-1.87ZM229.33,65.59v53.27c0,.48-.16.9-.42,1.25-.1.13-.21.24-.33.34-.06.05-.12.11-.19.15,0,0-.02-.01-.03-.02-.54-.34-.91-.98-.91-1.72v-53.92c0-.75.38-1.4.94-1.74.56.34.94.99.94,1.74v.65ZM233.54,111.53v8.75h0v4.81h0c0,.09-.02.18-.03.27-.08.63-.41,1.18-.9,1.47-.49-.3-.82-.84-.9-1.47-.01-.09-.03-.18-.03-.27v-4.81h0v-28.39h0v-33.2h0c0-.75.38-1.4.94-1.74.56.34.94.99.94,1.74v33.2h0v19.63ZM237.75,65.59v53.27c0,.75-.38,1.4-.94,1.74-.56-.34-.94-.99-.94-1.74v-53.92c0-.75.38-1.4.94-1.74.56.34.94.99.94,1.74v.65Z"
            />
          </g>
        </svg>
        <div className="title">
          <h2>The observatory</h2>
          <p>Discover the Locations on the map</p>
        </div>
      </div>
    </div>
  );
}
