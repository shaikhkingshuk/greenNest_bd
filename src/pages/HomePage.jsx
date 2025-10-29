import React from "react";
import Header from "../components/Header";
import { Outlet } from "react-router";
import { AuthContext } from "../context/AuthContext";
import Footer from "../components/Footer";

const HomePage = () => {
  return (
    <div className="bg-gradient-to-br from-white to-green-700 min-h-screen ">
      <header>
        <Header></Header>
      </header>

      <Outlet></Outlet>
      <footer>
        <Footer></Footer>
      </footer>
    </div>
  );
};

export default HomePage;
