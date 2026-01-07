import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import logo from "/images/logo.png";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Gallery", path: "/gallery" },
    { name: "News & Media", path: "/news" },
    { name: "Social Work", path: "/social" },
    { name: "Events", path: "/events" },
   
    { name: "Contact Us", path: "/contact" },
  ];

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">

        {/* Logo + Temple Name */}
        <div className="flex items-center gap-3">
          <img
            src={logo}
            alt="Shree Madiwaleshwar Logo"
            className="w-12 h-12 object-contain"
          />
          <h1 className="text-lg md:text-xl font-bold text-orange-700 leading-tight">
            SHREE MADIWALESHWAR <br className="hidden md:block" />
            MAHAMATH
          </h1>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8">
          {links.map((link) => (
            <li key={link.name}>
              <NavLink
                to={link.path}
                className={({ isActive }) =>
                  `text-gray-700 font-medium hover:text-orange-600 transition ${
                    isActive
                      ? "text-orange-600 border-b-2 border-orange-600 pb-1"
                      : ""
                  }`
                }
              >
                {link.name}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Mobile Button */}
        <button
          className="md:hidden text-orange-700"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white shadow-lg">
          <ul className="flex flex-col space-y-4 p-6">
            {links.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => setOpen(false)}
                className="text-gray-700 font-semibold hover:text-orange-600 transition"
              >
                {link.name}
              </NavLink>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}
