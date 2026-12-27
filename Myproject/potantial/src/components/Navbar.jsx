
import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import logo from "../assets/Myassets/Images/brandlogo2.svg";
import { UserRound, ShoppingCart } from "lucide-react";

const Navbar = () => {
  const location = useLocation();

  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("isActive") || "null");
    } catch {
      return null;
    }
  });

  // Check login status whenever the route changes
  useEffect(() => {
    try {
      const activeUser = JSON.parse(
        localStorage.getItem("isActive") || "null"
      );

      setUser(activeUser);
    } catch {
      setUser(null);
    }
  }, [location.pathname]);

  const navStyle = ({ isActive }) =>
    `relative py-2 text-white
    after:content-['']
    after:absolute
    after:left-1/2
    after:-translate-x-1/2
    after:-bottom-1
    after:h-[4px]
    after:rounded-md
    after:bg-[#8BEA20]
    after:transition-all
    after:duration-300
    ${
      isActive
        ? "after:w-full"
        : "after:w-0 hover:after:w-full"
    }`;

  return (
    <div className="sticky top-0 z-50 flex items-center justify-between border-y-2 border-[#8BEA20] bg-[#080B08] p-1 text-white">

      {/* Logo */}
      <div className="w-50">
        <NavLink to="/">
          <img src={logo} alt="Potential Logo" />
        </NavLink>
      </div>

      {/* Navigation Links */}
      <div className="flex flex-row gap-10">

        <NavLink to="/" className={navStyle}>
          Home
        </NavLink>

        <NavLink to="/products" className={navStyle}>
          Product
        </NavLink>

        <NavLink to="/about" className={navStyle}>
          About
        </NavLink>

        <NavLink to="/support" className={navStyle}>
          Support
        </NavLink>

        <NavLink to="/contact" className={navStyle}>
          Contact
        </NavLink>

      </div>

      {/* User and Cart Icons */}
      <div className="mr-2 flex flex-row items-center gap-7">

        {/* Dynamic Profile Icon */}
        <NavLink
          to="/profile"
          title={user ? user.UserName : "Profile"}
          className={({ isActive }) =>
            `flex h-9 w-9 items-center justify-center rounded-full transition duration-300 ${
              user
                ? "bg-[#8BEA20] font-black text-[#101510] hover:scale-110"
                : "text-white hover:bg-white/10 hover:text-[#8BEA20]"
            } ${
              isActive && !user ? "text-[#8BEA20]" : ""
            }`
          }
        >
          {user?.UserName ? (
            <span className="text-base uppercase">
              {user.UserName.trim().charAt(0)}
            </span>
          ) : (
            <UserRound size={21} />
          )}
        </NavLink>

        {/* Cart */}
        <NavLink to="/cart" className={navStyle}>
          <ShoppingCart size={21} />
        </NavLink>

      </div>
    </div>
  );
};

export default Navbar;
