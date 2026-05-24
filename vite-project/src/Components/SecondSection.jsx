import React from "react";

const SecondSection = () => {
  return (
    <section className="relative flex flex-col lg:flex-row items-center justify-between w-full min-h-screen px-8 md:px-16 lg:px-24 py-16 overflow-hidden gap-16">
      {/* Image Section */}
      <div className="relative flex justify-center items-center">
        <img src="mbg.png" alt="mbg" className="w-72 md:w-80 object-cover" />

        <img
          src="man.png"
          alt="man"
          className="absolute bottom-0 left-0 w-72 md:w-80 object-contain"
        />
      </div>

      {/* Text Section */}
      <div className="flex flex-col gap-6 max-w-lg justify-center items-start">
        <h2 className="text-4xl font-bold">
          Why Customers <span className="text-orange-600">Love Us</span>
        </h2>

        <p className="text-gray-600 leading-8">
          Lorem ipsum dolor sit amet consectetur. Sed diam dolor vivamus nibh
          fermentum vulputate tortor. Egestas facilisi luctus turpis arcu
          dignissim. Amet neque enim etiam purus id. Tortor sit orci blandit
          cursus turpis.
        </p>

        <button className="bg-teal-700 text-white px-8 py-4 rounded-full hover:bg-teal-800 transition">
          Explore Our Story →
        </button>
      </div>
    </section>
  );
};

export default SecondSection;
