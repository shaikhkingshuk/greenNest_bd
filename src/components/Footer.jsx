import React from "react";
import { Link } from "react-router";
import { FaInstagram, FaFacebook, FaPinterest } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-black/80 text-white px-2 py-6 border-none ">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        {/* Quick Links */}
        <ul className="flex gap-4">
          <li>
            <Link to="/" className="hover:underline">
              About
            </Link>
          </li>
          <li>
            <Link to="/" className="hover:underline">
              Contact
            </Link>
          </li>
          <li>
            <Link to="/" className="hover:underline">
              Privacy Policy
            </Link>
          </li>
        </ul>

        <div className="flex gap-4 text-xl">
          <Link to="https://www.instagram.com/">
            <FaInstagram />
          </Link>
          <Link to="https://www.facebook.com/">
            <FaFacebook />
          </Link>
          <Link to="https://www.pinterest.com/">
            <FaPinterest />
          </Link>
        </div>

        <div className="text-sm">
          &copy; 2025 GreenNest. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
