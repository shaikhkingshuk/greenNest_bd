import React from "react";

const experts = [
  {
    id: 1,
    name: "Dr. Md. Mofazzal Hossain",
    specialization:
      "Vegetable seed technology, post-harvest biology, and organic farming.",
    image:
      "https://ums-local.seu.edu.bd/file-server/v/2.0.0/profile-picture/hossain.mofazzal_dqtedh0v.jpg",
  },
  {
    id: 2,
    name: "Dr. Abul Hasnat M. Solaiman",
    specialization:
      "Safe vegetable production, climate-smart agriculture, and urban/vertical farming.",
    image: "https://ahmsolaiman.com/public/frontend/images/profile.jpg",
  },
  {
    id: 3,
    name: "Dr. Md. Hassanur Rahman",
    specialization:
      "Plant developmental physiology and sustainable fruit production.",
    image: "https://hstu.ac.bd/profile/img/teachers/75.jpg",
  },
];

const ExpertList = () => {
  return (
    <section className="py-10 ">
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-green-700 text-center mb-8">
          Meet Our Plant Experts
        </h2>

        <div className="space-y-6">
          {experts.map((expert) => (
            <div
              key={expert.id}
              className="flex flex-col items-center sm:flex-row bg-white/30 shadow-lg rounded-2xl overflow-hidden h-auto sm:h-[200px]"
            >
              <div className="sm:w-1/3 w-60  h-60 sm:h-70 ">
                <img
                  src={expert.image}
                  alt={expert.name}
                  className="w-full h-full object-cover rounded-2xl"
                  loading="lazy"
                />
              </div>

              <div className="sm:w-2/3 p-6 flex flex-col justify-center">
                <h3 className="text-xl font-semibold text-gray-900">
                  {expert.name}
                </h3>
                <p className="text-gray-600 mt-2 text-sm leading-relaxed">
                  {expert.specialization}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExpertList;
