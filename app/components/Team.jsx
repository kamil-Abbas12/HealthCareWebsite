import { ArrowUpRight } from "lucide-react";
import { FaStar, FaStarHalfStroke } from "react-icons/fa6";
import React from "react";

const Team = () => {
  return (
    <section
      id="team"
      className="w-full bg-white relative z-20 py-16 md:py-24 lg:py-28"
    >
      <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-20">
        {/* Section Tag */}
        <div className="text rounded-full px-4 w-fit text-base sm:text-lg py-2 text-gray-800 bg-zinc-100 text-center mx-auto md:mx-0">
          Our Team
        </div>

        {/* Heading + Button */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-center mt-6 space-y-6 md:space-y-0">
          <div className="flex-1 text-center md:text-left space-y-2">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl  leading-snug">
              Connect with Certified Physicians
            </h2>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl  leading-snug">
              Behind Doutor's Online Care
            </h2>
          </div>

          <div className="flex flex-col items-center md:items-end">
            <div className="flex items-center text-blue-500 text-base sm:text-lg cursor-pointer gap-2">
              View Our Team
              <ArrowUpRight size={26} />
            </div>
            <div className="border border-blue-500 w-32 sm:w-40 mt-2"></div>
          </div>
        </div>

        {/* Team Grid */}
        <div
          className="
            grid grid-cols-1 
            sm:grid-cols-2 
            md:grid-cols-2 
            lg:grid-cols-3 
            xl:grid-cols-4 
            gap-6 md:gap-8 lg:gap-10 
            pt-10
          "
        >
          {/* Card */}
          {[1, 2, 3, 4].map((item, i) => (
            <div
              key={i}
              className="
                flex flex-col items-center rounded-md 
                bg-zinc-100 py-8 px-4 
                space-y-4 shadow-sm hover:scale-105 
                transition-transform duration-300 
                w-full max-w-[95%] mx-auto
              "
            >
              {/* Image */}
              <div className="rounded-full w-40 h-40 sm:w-48 sm:h-48 md:w-56 md:h-56 lg:w-60 lg:h-60 bg-white overflow-hidden flex items-center justify-center">
                <img
                  src={`team${i + 1}.png`}
                  alt={`team${i + 1}`}
                  className="w-full h-full object-contain rounded-full"
                />
              </div>

              {/* Info */}
              <h1 className="text-xl lg:text-2xl  text-gray-900 text-center">
                {["Dr.Ian Lanning", "Dr.James Walker", "Dr.Sara Khan", "Dr.Benjamin Harris"][i]}
              </h1>
              <h3 className="text-sm sm:text-base text-gray-500 text-center">
                {["MBBS, MRCP (UK)", "MD, PhD (Neuroscience)", "MD, FACS", "MBBS, FRCP"][i]}
              </h3>

              <button className="bg-gray-800 text-white px-5 py-2 rounded-full text-sm hover:bg-blue-500 transition">
                {["Hormonal Care", "Brain Health", "Invasive Surgery", "Cardiology"][i]}
              </button>

              <h3 className="text-sm sm:text-base text-gray-500 text-center">
                {["12+ Years", "10+ Years", "9+ Years", "15+ Years"][i]} of Experience
              </h3>

              <div className="border border-white w-3/4"></div>

              {/* Stars */}
              <div className="flex items-center space-x-2">
                <ul className="flex space-x-0.5">
                  <FaStar color="orange" />
                  <FaStar color="orange" />
                  <FaStar color="orange" />
                  <FaStar color="orange" />
                  <FaStarHalfStroke color="orange" />
                </ul>
                <span className="text-sm font-medium">
                  {["4.9", "4.8", "4.7", "4.9"][i]}
                </span>
                <span className="text-xs text-gray-500">
                  ({["3500", "3440", "3310", "3700"][i]} reviews)
                </span>
              </div>

              <div className="border border-white w-3/4"></div>

              {/* Button Row */}
              <div className="flex items-center  mt-4">
                <button className="bg-blue-500 text-white px-4 py-2 rounded-full text-sm hover:bg-white hover:text-blue-500 transition">
                  Book Now
                </button>
                <ArrowUpRight
                  size={32}
                  className="text-white bg-blue-500 p-2 rounded-full hover:bg-white hover:text-blue-500 transition"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
