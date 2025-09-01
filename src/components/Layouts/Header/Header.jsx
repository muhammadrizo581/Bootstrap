import React from "react";
import { NavLink } from "react-router-dom";
import logo from "../../../assets/logo.svg";

const Header = () => {
  return (
    <div className="bg-[rgb(28,30,83)] w-full h-[80px]">
      <div className="container h-full">
        <div className="flex justify-between items-center h-full">
          <img src={logo} alt="logo" />

          <ul className="flex gap-[30px] text-gray-300 items-center">
            <li>
              <NavLink
                to="/"
                className={({ isActive }) =>
                  isActive ? "text-white font-semibold" : "hover:text-white"
                }
              >
                Home
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/about-us"
                className={({ isActive }) =>
                  isActive ? "text-white font-semibold" : "hover:text-white"
                }
              >
                About us
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/pricing"
                className={({ isActive }) =>
                  isActive ? "text-white font-semibold" : "hover:text-white"
                }
              >
                Pricing
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/work"
                className={({ isActive }) =>
                  isActive ? "text-white font-semibold" : "hover:text-white"
                }
              >
                Work
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/blog"
                className={({ isActive }) =>
                  isActive ? "text-white font-semibold" : "hover:text-white"
                }
              >
                Blog
              </NavLink>
            </li>

            <li>
              <NavLink to="/contact">
                <button className="text-[14px] text-white bg-transparent border border-white rounded-[41px] px-[30px] py-[10px] hover:bg-white hover:text-[rgb(28,30,83)] transition">
                  Contact us
                </button>
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Header;
