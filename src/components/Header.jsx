import React, { useContext } from "react";
import { Link } from "react-router";
import { FiAlignCenter } from "react-icons/fi";
import { signOut } from "firebase/auth";
import { auth } from "../firebase/firebase.config";
import { toast } from "react-toastify";
import { AuthContext } from "../context/AuthContext";

const Header = () => {
  const { setUser } = useContext(AuthContext);
  const handleLogout = (e) => {
    e.preventDefault();
    signOut(auth)
      .then(() => {
        toast.success("Logged out successfully...");
        setUser(null);
      })
      .catch((error) => {
        toast.error(error.code, error.message);
      });
  };
  return (
    <div className="navbar backdrop-blur-md bg-white/30  shadow-sm">
      <div className="navbar-start">
        <div className="dropdown">
          <div
            tabIndex={0}
            role="button"
            className="btn btn-ghost w-15 lg:hidden"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex="-1"
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow font-semibold"
          >
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/plants">Plants</Link>
            </li>
            <li>
              <Link to="/profile">My Profile</Link>
            </li>
          </ul>
        </div>
        <a className="btn btn-ghost w-20 lg:w-35 text-xl font-black text-green-900">
          GreenNest
        </a>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 font-semibold">
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/plants">Plants</Link>
          </li>
          <li>
            <Link to="/profile">My Profile</Link>
          </li>
        </ul>
      </div>
      <div className="navbar-end">
        <div className="w-10 mr-2">
          <img
            className="rounded-full"
            alt="Tailwind CSS Navbar component"
            src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
          />
        </div>
        <div className="dropdown dropdown-end">
          <div
            tabIndex={0}
            role="button"
            className="btn m-1 bg-emerald-600 border-none"
          >
            <FiAlignCenter />
          </div>
          <ul
            tabIndex="-1"
            className="dropdown-content menu backdrop-blur-md bg-white/30 rounded-box z-1 w-52 p-2 shadow-sm"
          >
            <Link>Name</Link>
            <button onClick={handleLogout}>Logout</button>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Header;
