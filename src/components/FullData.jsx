import React from "react";
import FlowerCard from "./FlowerCard";

const FullData = ({ data }) => {
  return (
    <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-7">
      {data.map((val) => (
        <FlowerCard key={val.plantId} val={val}></FlowerCard>
      ))}
    </div>
  );
};

export default FullData;
