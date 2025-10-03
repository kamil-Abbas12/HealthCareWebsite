import { ArrowUpRight, Check } from "lucide-react";
import Image from "next/image";
import React from "react";

const Services = () => {
  return (
    <section
      id="services"
      className="w-full relative z-20   bg-blue-500 py-10 md:py-20"
    >
      <div className="container mx-auto px-5  lg:px-20">
        {/* ---- Heading Section ---- */}
<div className="flex flex-col space-y-6">
  <div className="flex justify-start md:justify-center lg:justify-start">
    <div className="w-fit bg-white text-blue-500 text-lg px-4 py-2 rounded-full">
      Our Services
    </div>
  </div>

  <div className="w-full flex flex-col items-start md:items-center lg:flex-row lg:justify-between">
    <div className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-snug">
      <div>Complete Online Care,</div>
      <div>Customized to Your Needs</div>
    </div>

    <div className="flex flex-col items-start text-white mt-5 lg:mt-0">
      <div className="flex items-center space-x-2 text-lg lg:text-xl">
        <span>Explore Our Services</span>
        <ArrowUpRight size={30} />
      </div>
      <div className="border-b border-white w-full"></div>
    </div>
  </div>
</div>


        {/* ---- Services Grid ---- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {/* Card 1 */}
          <div className="bg-white w-full rounded-md hover:bg-blue-300 transition-transform duration-300 hover:scale-105 text-gray-700 p-6 cursor-pointer">
            <Image
              src="/service1.jpg"
              alt="service1"
              width={350}
              height={200}
              className="rounded-md w-full h-auto object-cover"
            />
            <h1 className="text-xl md:text-2xl text-blue-600 mt-5 hover:text-gray-950">
              Primary Health Support
            </h1>

            <div className="mt-4 space-y-2">
              <div className="flex items-start space-x-2">
                <Check size={24} className="text-blue-500" />
                <span>Coughs, viruses, temperature spikes</span>
              </div>
              <div className="flex items-start space-x-2">
                <Check size={24} className="text-blue-500" />
                <span>Connection with certified physicians</span>
              </div>
              <div className="flex items-start space-x-2">
                <Check size={24} className="text-blue-500" />
                <span>Skin irritations, wound care, rashes</span>
              </div>
            </div>

            <p className="text-gray-500 mt-4 text-start">
              Receive prompt assistance for routine wellness needs — all from
              home.
            </p>

            <div className="flex items-center mt-6 space-x-2">
              <button className="px-5 py-2 rounded-full text-blue-600 bg-gray-100 hover:bg-blue-500 hover:text-white transition">
                Discover more
              </button>
              <ArrowUpRight
                size={35}
                className="rounded-full p-1 text-blue-500 bg-gray-100 hover:bg-blue-500 hover:text-white transition"
              />
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white w-full rounded-md hover:bg-blue-300 transition-transform duration-300 hover:scale-105 text-gray-700 p-6 cursor-pointer">
            <Image
              src="/service2.jpg"
              alt="service2"
              width={350}
              height={200}
              className="rounded-md w-full h-auto object-cover"
            />
            <h1 className="text-xl md:text-2xl text-blue-600 mt-5 hover:text-gray-950">
              Emotional Wellness Care
            </h1>

            <div className="mt-4 space-y-2">
              <div className="flex items-start space-x-2">
                <Check size={24} className="text-blue-500" />
                <span>Worry, mood, tension management</span>
              </div>
              <div className="flex items-start space-x-2">
                <Check size={24} className="text-blue-500" />
                <span>Certified mental health specialists</span>
              </div>
              <div className="flex items-start space-x-2">
                <Check size={24} className="text-blue-500" />
                <span>Confidential video therapy calls</span>
              </div>
            </div>

            <p className="text-gray-500 mt-4 text-start">
              Connect with experts in emotional well-being — support is
              available.
            </p>

            <div className="flex items-center mt-6 space-x-2">
              <button className="px-5 py-2 rounded-full text-blue-600 bg-gray-100 hover:bg-blue-500 hover:text-white transition">
                Discover more
              </button>
              <ArrowUpRight
                size={35}
                className="rounded-full p-1 text-blue-500 bg-gray-100 hover:bg-blue-500 hover:text-white transition"
              />
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-white w-full rounded-md hover:bg-blue-300 transition-transform duration-300 hover:scale-105 text-gray-700 p-6 cursor-pointer">
            <Image
              src="/service3.jpg"
              alt="service3"
              width={350}
              height={200}
              className="rounded-md w-full h-auto object-cover"
            />
            <h1 className="text-xl md:text-2xl text-blue-600 mt-5 hover:text-gray-950">
              Medication Renewal Service
            </h1>

            <div className="mt-4 space-y-2">
              <div className="flex items-start space-x-2">
                <Check size={24} className="text-blue-500" />
                <span>Extend care medicine assistance</span>
              </div>
              <div className="flex items-start space-x-2">
                <Check size={24} className="text-blue-500" />
                <span>Quick confidential order process</span>
              </div>
              <div className="flex items-start space-x-2">
                <Check size={24} className="text-blue-500" />
                <span>Delivered straight to pharmacies</span>
              </div>
            </div>

            <p className="text-gray-500 mt-4 text-start">
              Easily continue your regular treatments from home — no queues, no
              complications.
            </p>

            <div className="flex items-center mt-6 space-x-2">
              <button className="px-5 py-2 rounded-full text-blue-600 bg-gray-100 hover:bg-blue-500 hover:text-white transition">
                Discover more
              </button>
              <ArrowUpRight
                size={35}
                className="rounded-full p-1 text-blue-500 bg-gray-100 hover:bg-blue-500 hover:text-white transition"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
