import React from "react";
import { useLoaderData } from "react-router";
import FullData from "../components/FullData";

const Plants = () => {
  const data = useLoaderData();
  return (
    <div className="flex justify-center w-full">
      <div className="px-5 mt-10">
        <FullData data={data}></FullData>
      </div>
    </div>
  );
};

export default Plants;
