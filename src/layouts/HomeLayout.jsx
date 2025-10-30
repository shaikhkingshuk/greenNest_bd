import React, { use } from "react";
import HalfData from "../components/halfData";
import SloganSlider from "../components/SloganSlider";
import { Link, useLoaderData } from "react-router";
import PlantTips from "../components/PlantTips";
import ExpertList from "../components/ExpertList";
import TopPlant from "../components/TopPlant";

const plantData = fetch("/plantTips.json").then((res) => res.json());

const HomeLayout = () => {
  const data = useLoaderData();

  const tipsData = use(plantData);
  // console.log(tipsData);

  return (
    <div>
      <div>
        <SloganSlider></SloganSlider>
      </div>
      <div className="flex justify-center w-full flex-col items-center">
        <div className="text-3xl font-bold text-green-800 mt-15">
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
      <div className="flex justify-center w-full flex-col items-center p-4">
        <h1 className="text-3xl font-bold text-green-800 mt-10">
          Plant Care Tips
        </h1>
        <div className="my-10 grid sm:grid-cols-2 md:grid-cols-3 gap-10 lg:gap-20">
          {tipsData.map((val) => (
            <PlantTips key={val.id} val={val}></PlantTips>
          ))}
        </div>
      </div>
      <div>
        <ExpertList></ExpertList>
      </div>
      <div className="border-t-2 border-green-700 mb-10 px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-green-800 mb-4 text-center my-5">
          ✨ Plant of the Week ✨
        </h2>
        <TopPlant data={data}></TopPlant>
      </div>
    </div>
  );
};

export default HomeLayout;
