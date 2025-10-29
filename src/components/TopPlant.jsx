import React from "react";

const TopPlant = ({ data }) => {
  const topPlant = data.reduce((best, current) =>
    current.rating > best.rating ? current : best
  );
  return (
    <div className="max-w-md mx-auto  p-5 rounded-2xl shadow-2xl bg-white/15 ">
      <img
        src={topPlant.image}
        alt={topPlant.plantName}
        className="w-full h-64 object-cover rounded-lg mb-4"
      />
      <h3 className="text-2xl font-semibold text-emerald-800">
        {topPlant.plantName}
      </h3>
      <p className="text-gray-800 ">{topPlant.description}</p>
      <p className="mt-3 font-bold text-emerald-700">
        ⭐ {topPlant.rating} | ₹{topPlant.price}
      </p>
    </div>
  );
};

export default TopPlant;
