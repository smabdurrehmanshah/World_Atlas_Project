import { MdPlace } from "react-icons/md";
import footerData from "../../api/footerApi.json";
import { TbMailPlus } from "react-icons/tb";
import { IoCallSharp } from "react-icons/io5";
import { NavLink } from "react-router-dom";

export const Footer = () => {
  const footerIcons = {
    MdPlace: <MdPlace />,
    IoCallSharp: <IoCallSharp />,
    TbMailPlus: <TbMailPlus />,
  };

  return (
    <footer className="footer">
      <div className="containerWrapper">
        <div className="container grid grid-three-cols">
          {footerData.map((curElem, index) => {
            return (
              <div className="footer-item" key={index}>
                <div className="icon">{footerIcons[curElem.icon]}</div>
                <div className="details">
                  <p className="title">{curElem.title}</p>
                  <p className="detail">{curElem.details}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="copyWright">
        <p>
          Copyright &copy; 2025, All Right Reserved{" "}
          <span>Abdur Rehman Shah</span>
        </p>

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
      </div>
    </footer>
  );
};
