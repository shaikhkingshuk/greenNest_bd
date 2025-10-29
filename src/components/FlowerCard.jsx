import React from "react";
import { Link } from "react-router";

const FlowerCard = ({ val }) => {
  return (
    <div className="card bg-white/20 shadow-sm rounded-3xl overflow-hidden transition-transform hover:scale-102 duration-200 w-full max-w-sm">
      <img
        src={val.image}
        alt={val.plantName}
        className="h-50 w-full object-cover"
      />

      <div className="p-5 flex flex-col justify-between h-52">
        <div>
          <h2 className="text-[20px] font-semibold text-black mb-1">
            {val.plantName}
          </h2>

          {/* Category */}
          <p className="text-sm text-gray-700 italic mb-1">{val.category}</p>

          {/* Description */}
          <p
            className="text-gray-600 text-[14px] line-clamp-2"
            title={val.description}
          >
            {val.description}
          </p>
        </div>

        <div className="mt-4 flex justify-between items-center">
          {/* Price */}
          <span className="text-green-800 font-bold">
            <span className="font-black text-[13px]">৳ </span>
            {val.price}
          </span>

          {/* Rating */}
          <div className="flex items-center space-x-1 text-yellow-500 text-sm">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="currentColor"
              viewBox="0 0 20 20"
              className="w-4 h-4"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.974a1 1 0 00.95.69h4.178c.969 0 1.371 1.24.588 1.81l-3.385 2.46a1 1 0 00-.364 1.118l1.286 3.974c.3.921-.755 1.688-1.54 1.118l-3.385-2.46a1 1 0 00-1.175 0l-3.385 2.46c-.785.57-1.84-.197-1.54-1.118l1.286-3.974a1 1 0 00-.364-1.118L2.045 9.401c-.783-.57-.38-1.81.588-1.81h4.178a1 1 0 00.95-.69l1.286-3.974z" />
            </svg>
            <span className="text-black">{val.rating}</span>
          </div>

          {/* View Details Button */}
          <Link
            to={`/plantInfo/${val.plantId}`}
            className="btn btn-sm bg-black/80 hover:bg-black/90 text-white px-3 py-1 rounded-lg border-none hover:scale-105"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FlowerCard;
