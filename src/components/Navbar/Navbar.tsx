import { NavLink } from "react-router-dom";
import "./Navbar.css";

type NavLinkItem = {
  id: number;
  label: string;
  url: string;
};

export default function Navbar({
  title,
  links,
}: {
  title: string;
  links: NavLinkItem[];
}) {
  return (
    <nav className="navbar">
      <div className="navbar-title">{title}</div>
      <ul className="navbar-links">
        {links.map((l) => (
          <li key={l.id}>
            <NavLink to={l.url} end={l.url === "/"} className={({ isActive }) => (isActive ? "active" : "")}>
              {l.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}