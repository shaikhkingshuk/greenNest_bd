import React from "react";
import Header from "../components/Header";
import { Outlet } from "react-router";
import { AuthContext } from "../context/AuthContext";

const HomePage = () => {
  return (
    <div className="bg-gradient-to-br from-white to-green-700 min-h-screen ">
      <header>
        <Header></Header>
      </header>

      <Outlet></Outlet>
    </div>
  );
};

export default HomePage;
