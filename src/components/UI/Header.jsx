import { NavLink } from "react-router-dom";
import "../../App.css";

export const Header = () => {
  return (
    <header>
      <div className="container">
        <div className="navbar">
          <NavLink to="/">
            <h1>WorldAtlas</h1>
          </NavLink>

          <nav>
            <ul>
              <NavLink to="/">
                <li>Home</li>
              </NavLink>
              <NavLink to="/about">
                <li>About</li>
              </NavLink>
              <NavLink to="/country">
                <li>Country</li>
              </NavLink>
              <NavLink to="/contact">
                <li>Contact</li>
              </NavLink>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
};
