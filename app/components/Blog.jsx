import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import React from "react";
import {
  FaFacebookF,
  FaGithub,
  FaLinkedin,
  FaLinkedinIn,
} from "react-icons/fa6";

const Blog = () => {
  return (
    <section id="blog" className="w-full bg-zinc-200 lg:h-[1000px] h-full">
      <div className="flex flex-col w-full h-full px-4 sm:px-6 md:px-10 lg:px-20 py-10 md:pt-10 lg:pt-40 space-y-5 sm:space-y-6 lg:space-y-8">
        <h3 className="bg-white text-center text-gray-800 w-fit rounded-full px-4 py-2 text-sm sm:text-base">
          Our Blog
        </h3>
        <div className="w-full flex flex-col lg:flex-row space-y-4 lg:space-y-0 items-start">
          <div className="left text-xl sm:text-2xl md:text-3xl lg:text-4xl lg:w-1/2 lg:mr-20 w-full mr-0 leading-tight">
            Expert Health Guides, Wellness Tips & Medical Resources
          </div>
          <div className="right lg:w-1/2 w-full lg:ml-20 ml-0 mt-4 lg:mt-0">
            <p className="text-gray-600 text-sm sm:text-base md:text-lg leading-relaxed">
              Discover reliable health articles, practical wellness tips, and
              expert guidance to stay informed and make confident health
              choices.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 w-full h-full gap-6 sm:gap-8 lg:gap-10 pt-4">
          <div className="bg-white flex flex-col w-full h-full hover:bg-blue-300 transition-all transform duration-300 ease-in hover:scale-105 rounded-md min-h-[400px] sm:min-h-[450px] lg:min-h-[500px]">
            <div className="pic object-cover rounded-t-md w-full h-48 sm:h-56 lg:h-64 overflow-hidden">
              <Image
                src="/blog1.jpg"
                alt="blog1"
                width={600}
                height={600}
                className="object-cover w-full h-full rounded-t-md"
              />
            </div>
            <div className="flex flex-col flex-1 p-4 sm:p-6 lg:p-8 space-y-3 sm:space-y-4">
              <h3 className="text-gray-500 text-sm sm:text-base">
                Feb 12, 2025
              </h3>
              <h1 className="text-gray-950 text-lg sm:text-xl font-medium leading-tight flex-1">
                Medical Perspectives on Mindfulness Therapy for Stress Relief
              </h1>
              <div className="flex flex-row w-full items-center cursor-pointer mt-auto">
                <button className="bg-blue-500 flex-1 max-w-[140px] sm:max-w-[160px] text-white px-4 py-2 text-sm sm:text-base hover:text-blue-500 hover:bg-white rounded-full cursor-pointer transition-colors duration-300">
                  Learn More
                </button>
                <ArrowUpRight
                  size={32}
                  className="text-white  hover:text-blue-500 hover:bg-white bg-blue-500 rounded-full  transition-colors duration-300 w-8 h-8 sm:w-10 sm:h-10"
                />
              </div>
            </div>
          </div>

          <div className="bg-white flex flex-col w-full h-full hover:bg-blue-300 transition-all transform duration-300 ease-in hover:scale-105 rounded-md min-h-[400px] sm:min-h-[450px] lg:min-h-[500px]">
            <div className="pic object-cover rounded-t-md w-full h-48 sm:h-56 lg:h-64 overflow-hidden">
              <Image
                src="/blog2.jpg"
                alt="blog2"
                width={600}
                height={600}
                className="object-cover w-full h-full rounded-t-md"
              />
            </div>
            <div className="flex flex-col flex-1 p-4 sm:p-6 lg:p-8 space-y-3 sm:space-y-4">
              <h3 className="text-gray-500 text-sm sm:text-base">
                March 5, 2025
              </h3>
              <h1 className="text-gray-950 text-lg sm:text-xl font-medium leading-tight flex-1">
                How Preventive Care Can Protect Your Long-Term Health
              </h1>
              <div className="flex flex-row w-full items-center cursor-pointer mt-auto">
                <button className="bg-blue-500 flex-1 max-w-[140px] sm:max-w-[160px] text-white px-4 py-2 text-sm sm:text-base hover:text-blue-500 hover:bg-white rounded-full cursor-pointer transition-colors duration-300">
                  Learn More
                </button>
                <ArrowUpRight
                  size={32}
                  className="text-white  hover:text-blue-500 hover:bg-white bg-blue-500 rounded-full  transition-colors duration-300 w-8 h-8 sm:w-10 sm:h-10"
                />
              </div>
            </div>
          </div>

          <div className="bg-white flex flex-col w-full md:max-w-[500px] mx-auto h-full hover:bg-blue-300 transition-all transform duration-300 ease-in hover:scale-105 rounded-md min-h-[400px] sm:min-h-[450px] lg:min-h-[500px]">
  <div className="pic object-cover rounded-t-md w-full h-48 sm:h-56 lg:h-64 overflow-hidden">
    <Image
      src="/blog3.jpg"
      alt="blog3"
      width={600}
      height={600}
      className="object-cover w-full h-full rounded-t-md"
    />
  </div>
  <div className="flex flex-col flex-1 p-4 sm:p-6 lg:p-8 space-y-3 sm:space-y-4">
    <h3 className="text-gray-500 text-sm sm:text-base">June 12, 2025</h3>
    <h1 className="text-gray-950 text-lg sm:text-xl font-medium leading-tight flex-1">
      How Preventive Care Can Protect Your Long-Term Health
    </h1>
    <div className="flex flex-row w-full items-center cursor-pointer mt-auto">
      <button className="bg-blue-500 flex-1 max-w-[140px] sm:max-w-[160px] text-white px-4 py-2 text-sm sm:text-base hover:text-blue-500 hover:bg-white rounded-full cursor-pointer transition-colors duration-300">
        Learn More
      </button>
      <ArrowUpRight
        size={32}
        className="text-white hover:text-blue-500 hover:bg-white bg-blue-500 rounded-full transition-colors duration-300 w-8 h-8 sm:w-10 sm:h-10"
      />
    </div>
  </div>
</div>

        </div>
      </div>
    </section>
  );
};

export default Blog;
