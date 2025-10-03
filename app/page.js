"use client";
import { useEffect, useState } from "react";
import About from "./components/About";

import {
  Ambulance,
  BookPlusIcon,
  Contact,
  Hospital,
  Stethoscope,
} from "lucide-react";
import { FaKitMedical, FaUserDoctor } from "react-icons/fa6";
import Navbar from "./components/Navbar";
import Image from "next/image";
import Services from "./components/Services";
import Team from "./components/Team";
import Blog from "./components/Blog";
import Appointment from "./components/Appointment";
import Footer from "./components/Footer";
export default function Home() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Calculate how much to move boxes upward based on scroll
  const moveUp = Math.min(scrollY * 0.8, 250); // max 150px upward

  return (
    <>
      <Navbar />
      <section id="home" className="relative w-full mb-0">
        {/* Hero Section */}
        <div className="w-full h-[750px]  bg-[url('/cover.jpg')] bg-cover bg-center flex md:items-center items-start relative">
          <div className="absolute inset-0 bg-black/30"></div>

          <div className="relative z-10 flex flex-col w-full md:items-start px-5 md:px-10  mt-30 ">
            <span className="font-bold md:space-y-2">
              <h1 className=" text-2xl sm:text-lg md:text-5xl  text-white">
                Trusted Online Healthcare
              </h1>
              <h1 className="text-2xl sm:text-lg md:text-5xl  text-white">
                that Brings Doctors Advice
              </h1>
              <h1 className="text-2xl sm:text-lg md:text-5xl   text-white">
                at Your Fingertips
              </h1>
            </span>

            <p className="text-sm mt-4 md:mt-7 md:text- lg:text-lg   text-white">
              Get professional medical advice, easy prescriptions, and fast
              referrals—24/7
            </p>

            <div className=" inset-0 z-10 mt-5 w-1/2 ">
              <button className="px-2 py-2 bg-white rounded-full  w-fit md:w-1/2 lg:w-1/4 font-medium cursor-pointer text-gray-950 hover:bg-blue-500 hover:text-white transition">
                Start Now
              </button>
            </div>
          </div>
        </div>

        {/* Floating Boxes Section */}
        <div
          className="relative w-full flex flex-col justify-center transition-transform duration-300"
          style={{
            marginTop: "80px",
            transform: `translateY(-${moveUp}px)`, // scroll animation
          }}
        >
          <div className="flex flex-col  lg:flex-row  space-x-10 container lg:space-y-0 space-y-5  w-full  md:sticky lg:top-[10vh] top-[30vh] z-20 md:px-40 px-10 mx-auto">
            <div className=" w-full h-full  lg:w-fit  container  lg:h-fit  bg-white rounded-xl shadow-lg z-20 translate-px">
              <div className="flex flex-col md:items-center items-start px-4 md:mt-10 md:my-0 my-5 space-y-4   md:justify-center justify-start">
                <FaUserDoctor size={60} className="text-blue-500" />
                <h1 className="text-xl text-gray-800 font-semibold md:text-center">
                  Free Consultation
                </h1>
                <p className="md:text-center text-start text-gray-500">
                  Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                  Dolorem soluta aliquam facere!
                </p>
              </div>
            </div>
            <div className=" w-full h-full container  lg:w-fit lg:h-fit  bg-white rounded-xl shadow-lg z-20 translate-px">
              <div className="flex flex-col md:items-center px-4 md:mt-10 mt-5 my-5 md:my-0 space-y-4   md:justify-center justify-start">
                <Ambulance size={60} className="text-blue-500" />
                <h1 className="text-xl text-gray-800 font-semibold md:text-center text-start">
                  Fast Service
                </h1>
                <p className="md:text-center text-start text-gray-500">
                  Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                  Dolorem soluta aliquam facere!
                </p>
              </div>
            </div>
            <div className="w-full  h-full lg:w-fit   container lg:h-fit bg-white rounded-xl shadow-lg z-20 translate-px">
              <div className="flex flex-col items-start justify-start md:items-center px-4 md:mt-10 md:my-0 my-5 space-y-4   md:justify-center">
                <FaKitMedical size={60} className="text-blue-500" />
                <h1 className="text-xl text-gray-800 font-semibold text-center">
                  Fast Service
                </h1>
                <p className="md:text-center text-start text-gray-500">
                  Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                  Dolorem soluta aliquam facere!
                </p>
              </div>
            </div>
          </div>
          <div className="items w-full h-full   lg:-mt-20 lg:-mb-23 flex flex-row lg:h-[150px] bg-gray-100 "></div>
        </div>
      </section>
      <About />
      <Services />
      <Team />
      <Blog />
      <Appointment />
      <Footer />
    </>
  );
}
