import React, { useContext } from "react";
import { Link, NavLink, useNavigate } from "react-router";
import { FiAlignCenter } from "react-icons/fi";
import { signOut } from "firebase/auth";
import { auth } from "../firebase/firebase.config";
import { toast } from "react-toastify";
import { AuthContext } from "../context/AuthContext";

const Header = () => {
  const navigate = useNavigate();

  const { user } = useContext(AuthContext);
  const handleLogout = (e) => {
    e.preventDefault();
    signOut(auth)
      .then(() => {
        toast.success("Logged out successfully...");
        // setUser(null);
        navigate("/sign-in");
      })
      .catch((error) => {
        toast.error(error.code, error.message);
      });
  };

  return (
    <div className="navbar backdrop-blur-md bg-white/30  shadow-sm z-10">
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
              <NavLink to="/">Home</NavLink>
            </li>
            <li>
              <NavLink to="/plants">Plants</NavLink>
            </li>
            <li>
              <NavLink to="/profile">My Profile</NavLink>
            </li>
          </ul>
        </div>
        <Link
          to="/"
          className="btn btn-ghost w-20 lg:w-35 text-xl font-black text-green-900"
        >
          GreenNest
        </Link>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 font-semibold">
          <li>
            <NavLink to="/">Home</NavLink>
          </li>
          <li>
            <NavLink to="/plants">Plants</NavLink>
          </li>
          <li>
            <NavLink to="/profile">My Profile</NavLink>
          </li>
        </ul>
      </div>
      <div className="navbar-end">
        {user ? (
          <div className="flex flex-row items-center">
            <div className="w-10 mr-2">
              <img
                className="rounded-full h-10 w-10"
                alt="Tailwind CSS Navbar component"
                src={user?.photoURL}
              />
            </div>

            <div className="dropdown dropdown-end">
              <div
                tabIndex={0}
                role="button"
                className="btn m-1 bg-green-700 shadow-none border-none"
              >
                <FiAlignCenter />
              </div>
              <ul
                tabIndex="-1"
                className="dropdown-content menu backdrop-blur-md bg-white/50 rounded-box z-999 w-52 p-2 shadow-sm"
              >
                <h1 className="flex justify-center font-bold">
                  {user?.displayName}
                </h1>
                <button className="btn btn-active" onClick={handleLogout}>
                  Logout
                </button>
              </ul>
            </div>
          </div>
        ) : (
          <div className="dropdown dropdown-end flex gap-2 sm:gap-3">
            <button
              className="btn btn-active"
              onClick={() => navigate("/sign-in")}
            >
              Login
            </button>
            <button
              className="btn btn-active"
              onClick={() => navigate("/sign-up")}
            >
              Register
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Header;
