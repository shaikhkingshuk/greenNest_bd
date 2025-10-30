import React from "react";
import { useLoaderData, useParams } from "react-router";
import { toast } from "react-toastify";

const PlantDetails = () => {
  const { plantId } = useParams();
  const data = useLoaderData();

  // console.log(id);

  const result = data.find((val) => String(val.plantId) === plantId);
  // console.log(result);

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success("Form submitted successfully...");
    e.target.reset();
  };

  return (
    <div className="flex flex-col justify-start items-center min-h-screen  p-4 ">
      <h1 className=" font-bold text-2xl sm:text-3xl md:text-4xl text-green-800 my-3 md:my-10">
        Flower Details
      </h1>
      <div className="max-w-2xl w-full bg-white/10 rounded-2xl shadow-2xl overflow-hidden ">
        {/* Image */}
        <img
          src={result.image}
          alt={result.plantName}
          className="w-full h-90 object-cover"
        />

        {/* Details */}
        <div className="p-6 space-y-3">
          <h1 className="text-2xl md:text-3xl font-bold text-green-700">
            {result.plantName}
          </h1>

          <p className="text-gray-700 text-base md:text-lg leading-relaxed">
            {result.description}
          </p>

          <div className="border-t pt-4 space-y-2 text-gray-800 text-sm md:text-lg">
            <p>
              <span className="font-bold">Category: </span> {result.category}
            </p>
            <p>
              <span className="font-bold">Care Level: </span>
              {result.careLevel}
            </p>
            <p>
              <span className="font-bold">Price: </span>
              <span className="text-green-700 font-semibold">
                <span className="font-black text-sm md:text-base">৳ </span>
                {result.price}
              </span>
            </p>
            <p>
              <span className="font-bold">Rating: </span> ⭐ {result.rating}
            </p>
            <p>
              <span className="font-bold">Stock: </span>
              {result.availableStock > 0
                ? `${result.availableStock} available`
                : "Out of stock"}
            </p>
            <p>
              <span className="font-bold">Provider: </span>
              {result.providerName}
            </p>
          </div>
        </div>
      </div>

      <div className="hero-content flex flex-col items-center  w-full">
        <h1 className=" font-bold text-2xl sm:text-3xl md:text-4xl text-green-800 my-3 md:my-10">
          Book Consultation
        </h1>
        <div className="card bg-black/40 w-full max-w-lg shrink-0 shadow-2xl">
          <div className="card-body">
            <form onSubmit={handleSubmit}>
              <fieldset className="fieldset ">
                {/* Name */}

                <label className="label font-bold text-[15px]">Name</label>
                <input
                  type="text"
                  className="input w-full"
                  placeholder="your name"
                  required
                />

                {/* Email */}

                <label className="label font-bold text-[15px]">Email</label>
                <div>
                  <input
                    type="email"
                    className="input w-full"
                    placeholder="your email"
                    required
                  ></input>
                </div>
                <div className="border border-gray-700  mt-5"></div>

                <button
                  type="submit"
                  className="btn btn-neutral bg-black/50 border-none "
                >
                  Book Now
                </button>
              </fieldset>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlantDetails;
