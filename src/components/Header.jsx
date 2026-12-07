import logo from "../assets/brand-logo.png";
import groupLogo from "../assets/group-logo.png";
import { site } from "../data/site";

export default function Header({ page }) {
  return (
    <header className="site-header">
      <a href="#main" className="brand" aria-label={`${site.name} home`}>
        <img src={logo} width="1600" height="418" alt={site.name} />
      </a>
      <div className="header-end">
        <img
          className="group-logo"
          src={groupLogo}
          width="1600"
          height="610"
          alt="Kamdhenu Group"
        />
      </div>
    </header>
  );
}
