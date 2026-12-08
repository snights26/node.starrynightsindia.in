import { MdMap, MdArrowOutward } from "react-icons/md";
import { Link } from "react-router-dom";
import "./GlobalExplorerPromo.css";

export default function GlobalExplorerPromo() {
  return (
    <Link
      to="/global-explorer"
      className="global-explorer-promo"
    >
      <div
        className="global-explorer-promo__icon"
        aria-hidden="true"
      >
        <MdMap />
      </div>

      <div className="global-explorer-promo__copy">
        <h2>Starry Nights Global Explorer</h2>
      </div>

      <div
        className="global-explorer-promo__arrow"
        aria-hidden="true"
      >
        <MdArrowOutward />
      </div>
    </Link>
  );
}
