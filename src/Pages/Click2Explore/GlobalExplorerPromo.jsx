import { MdMap, MdTravelExplore } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import "./GlobalExplorerPromo.css";

export default function GlobalExplorerPromo() {
  const navigate = useNavigate();

return (
  <section className="global-explorer-promo">

    <div
      className="global-explorer-promo__icon"
      aria-hidden="true"
    >
      <MdMap />
    </div>

    <div className="global-explorer-promo__copy">
      <h2>Starry Nights Global Explorer</h2>
    </div>

    <button
      type="button"
      onClick={() => navigate("/global-explorer")}
    >
      Begin Exploring →
    </button>

  </section>
);
}
