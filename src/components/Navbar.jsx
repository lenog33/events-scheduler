import { Link, NavLink } from 'react-router';

// DaisyUI 5 markiert den aktiven Menüpunkt mit der Klasse "menu-active".
const navLinkClass = ({ isActive }) => (isActive ? 'menu-active' : '');

function Navbar() {
  return (
    <header className="navbar bg-base-100 shadow-sm">
      <div className="container mx-auto flex flex-wrap items-center justify-between gap-2 px-4">
        <Link to="/" className="text-xl font-bold">
          Event Scheduler
        </Link>

        <nav>
          <ul className="menu menu-horizontal gap-1 px-1">
            <li>
              <NavLink to="/" end className={navLinkClass}>
                Events
              </NavLink>
            </li>
            <li>
              <NavLink to="/events/new" className={navLinkClass}>
                Event erstellen
              </NavLink>
            </li>
            <li>
              <NavLink to="/signin" className={navLinkClass}>
                Anmelden
              </NavLink>
            </li>
            <li>
              <NavLink to="/signup" className={navLinkClass}>
                Registrieren
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
