import React from "react";
import HalfData from "../components/halfData";
import SloganSlider from "../components/SloganSlider";
import { Link, useLoaderData } from "react-router";

const HomeLayout = () => {
  const data = useLoaderData();
  return (
    <div>
      <div>
        <SloganSlider></SloganSlider>
      </div>
      <div className="flex justify-center w-full flex-col items-center">
        <div className="text-4xl font-bold text-green-800 mt-15">
          Our top rated plants
        </div>
        <div className="px-5 mt-10">
          <HalfData data={data}></HalfData>
        </div>
        <div>
          <Link
            to="/plants"
            className="btn btn-sm md:btn-lg bg-green-700 hover:bg-green-900 text-white px-3 py-1 rounded-lg border-none hover:scale-105 mt-10 "
          >
            Show all
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HomeLayout;
