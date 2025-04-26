import React from "react";
import { FaPlusCircle } from "react-icons/fa";
import { Link, NavLink } from "react-router"; 
const Navbar = () => {
  const links = (
    <>
      <li className="plus-font">
        <NavLink to="/" className={({ isActive }) => isActive ? "text-purple-500" : ""}>Home</NavLink>
      </li>
      <li className="plus-font">
        <NavLink to="/my-booking" className={({ isActive }) => isActive ? "text-purple-500" : ""}>My Bookings</NavLink>
      </li>
      <li className="plus-font">
        <NavLink to="/Blogs" className={({ isActive }) => isActive ? "text-purple-500" : ""}>Blogs</NavLink>
      </li>
      <li className="plus-font">
        <NavLink to="/Contact" className={({ isActive }) => isActive ? "text-purple-500" : ""}>Contact</NavLink>
      </li>
    </>
  );

  return (
    <div className="navbar container mx-auto">
      <div className="navbar-start">
        <div className="dropdown">
          <label tabIndex={0} className="btn btn-ghost lg:hidden">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
            </svg>
          </label>
          <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-50 p-2 shadow bg-base-100 rounded-box w-52">
            {links}
          </ul>
        </div>
        <FaPlusCircle className="text-blue-600 text-xl" />
        <Link to="/" className="text-2xl font-bold plus-font ml-2">Phudu</Link>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 gap-6 plus-font">{links}</ul>
      </div>
      <div className="navbar-end">
        <a className="btn bg-blue-600 text-white rounded-full">Emergency</a>
      </div>
    </div>
  );
};

export default Navbar;
