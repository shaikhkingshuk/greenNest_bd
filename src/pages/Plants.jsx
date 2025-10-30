import React from "react";
import { useLoaderData } from "react-router";
import FullData from "../components/FullData";

const Plants = () => {
  const data = useLoaderData();
  return (
    <div className="flex flex-col items-center w-full mt-5 mb-20">
      <h1 className="text-3xl md:text-4xl text-green-800 font-bold my-5">
        All Plants
      </h1>
      <div className="px-5 mt-10">
        <FullData data={data}></FullData>
      </div>
    </div>
  );
};

export default Plants;
