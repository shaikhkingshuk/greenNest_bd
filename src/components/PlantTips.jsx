import React from "react";

const PlantTips = ({ val }) => {
  return (
    <div className="bg-white/10 rounded-2xl max-w-60 w-full shadow-2xl pt-4 space-y-2 text-gray-800 md:text-lg p-4">
      <h1 className="text-shadow-lg">
        <span className=" font-bold md:text-[20px] text-green-900">
          Category :{" "}
        </span>
        {val.category}
      </h1>
      <h1 className="text-shadow-lg">
        <span className="font-bold md:text-[20px] text-green-800">Tip : </span>
        {val.tip}
      </h1>
    </div>
  );
};

export default PlantTips;
