import { Link } from "react-router-dom";
import "./Logo.css";

function Logo({ onClick }) {
  return (
    <Link
      to="/"
      className="brand-logo"
      onClick={onClick}
      aria-label="Kat Mann - Home"
    >
      &lt;kat<span> /</span>&gt;
    </Link>
  );
}

export default Logo;