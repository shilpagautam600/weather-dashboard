
import { NavLink } from "react-router-dom";

function Navbar() {

  return (

    <header>

      <nav className="navbar">

        <NavLink
          to="/"
          className="logo"
        >
          ☀ SkyCast
        </NavLink>

        <div className="nav-links">

          <NavLink to="/" end>
            Home
          </NavLink>

          <NavLink to="/about">
            About
          </NavLink>

          <NavLink to="/contact">
            Contact
          </NavLink>

        </div>

      </nav>

    </header>

  );

}

export default Navbar;
