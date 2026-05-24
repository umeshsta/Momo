import React from "react";


const Hero = () => {
  return (
    <section className="relative flex px-8 md:px-16 lg:px-24 pt-32 pb-20 min-h-screen overflow-hidden  items-center ">
      <div className="relative z-10 flex flex-col gap-6 max-w-lg">
        <p className=" text-[#6B788E]">RESTAURANT</p>
        <h1 className="text-[61px] font-bold">
          The{" "}
          <span className="bg-[url('/bg.png')] bg-contain bg-no-repeat bg-center text-white  ">
            #one
          </span>{" "}
          <br /> Momo <span className=" text-[#D95103]">Restaurant</span>
        </h1>
        <p>
          More than <span className="text-[#D95103]">20+ Varieties</span> of
          momo available for you
        </p>
        <button className="bg-[#0C6967] py-5 px-10 rounded-full text-white w-60 h-20">
          {" "}
          Explore Food Menu{" "}
        </button>
      </div>

      <div className="flex justify-center items-center ">
        <img
          src="/hero.png"
          alt=""
          className=" h-100 absolute z-20 right-20   "
        />
        <img
          src="/circle.png"
          alt="circle"
          className="absolute right-0 h-80  z-5 h-screen"
        />
      </div>
    </section>
  );
};

export default Hero;
