import { ChevronRight, PhoneCallIcon } from 'lucide-react';
import React from 'react';
import { FaFacebook, FaGithub, FaInstagram, FaLinkedin, FaLinkedinIn, FaSquareFacebook, FaStaylinked, FaTwitter, FaX } from 'react-icons/fa6';
import { MdEmail, MdLocationOn } from "react-icons/md";

const Footer = () => {
  return (
    <section className="w-full h-[500px] relative bg-white">
      <div className="grid grid-cols-1 md:grid-cols-2  lg:grid-cols-[1.6fr_1fr_1.6fr_1fr] gap-10 md:gap-30 lg:gap-20 my-10 md:my-25 mx-2  sm:mx-3 md:mx-5  lg:mx-30 max-w-7xl px-2 md:px-5 lg:px-6">

        {/* 1️⃣ Logo & Contact Info */}
        <div className="flex flex-col w-full ">
          <h1 className="text-gray-800 font-semibold text-2xl  mb-5  flex  items-center gap-2">
            <img 
              src="logo.png" 
              width={50} 
              alt="logo" 
                       />
            CuraHealth
          </h1>
          
          <div className="space-y-4 text-gray-700">
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>

            <div className="flex flex-row gap-4 items-center">
              <MdLocationOn size={24} className="text-blue-500 hover:text-gray-800" />
              <p className="hover:text-blue-500 cursor-pointer">London NW1 6XE, United Kingdom</p>
            </div>
            
            <div className="flex flex-row gap-4 items-center">
              <PhoneCallIcon size={20} className="text-blue-500 hover:text-gray-800" />
              <p className="hover:text-blue-500 cursor-pointer">+44 20 7946 0958</p>
            </div>
            
            <div className="flex flex-row gap-4 items-center">
              <MdEmail size={20} className="text-blue-500 hover:text-gray-800" />
              <p className="hover:text-blue-500 cursor-pointer">hello@curahealth.com</p>
            </div>
            <div className="flex flex-row gap-6 items-center">
              <FaSquareFacebook size={25} className="hover:text-blue-500  text-gray-800 cursor-pointer" />
              <FaLinkedinIn size={25} className="hover:text-blue-500 text-gray-800 cursor-pointer" />
              <FaGithub size={25} className="hover:text-blue-500 text-gray-800 cursor-pointer" />
              <FaInstagram size={25} className="hover:text-blue-500  text-gray-800 cursor-pointer" />

            </div>
          </div>
        </div>

        {/* 2️⃣ Quick Links */}
        <div className="flex flex-col w-full">
          <h1 className="text-gray-800 font-semibold text-2xl mb-7">Quick Links</h1>
          <ul className="space-y-6 text-gray-700">
            <li className="flex gap-2 hover:text-blue-500 cursor-pointer items-center"><ChevronRight size={16}/>About Us</li>
            <li className="flex gap-2 hover:text-blue-500 cursor-pointer items-center"><ChevronRight size={16}/>Our Services</li>
            <li className="flex gap-2 hover:text-blue-500 cursor-pointer items-center"><ChevronRight size={16}/>Our Team</li>
            <li className="flex gap-2 hover:text-blue-500 cursor-pointer items-center"><ChevronRight size={16}/>Our Blog</li>
            <li className="flex gap-2 hover:text-blue-500 cursor-pointer items-center"><ChevronRight size={16}/>Contact Us</li>
          </ul>
        </div>

        {/* 3️⃣ Working Hours */}
        <div className="flex flex-col w-full">
          <h1 className="text-gray-800 font-semibold text-2xl mb-5">Working Hours</h1>
          <ul className="w-full space-y-4">
            {[
              "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"
            ].map((day, idx) => (
              <li key={idx} className="flex items-center w-full">
                <span className="text-gray-800 font-medium min-w-[80px]">{day}</span>
                <div className="flex-grow mx-3 h-[1px] bg-[repeating-linear-gradient(to_right,#6b7280_0,#6b7280_2px,transparent_2px,transparent_4px)]"></div>
                <span className="text-gray-700 text-sm font-medium whitespace-nowrap">08:00 am - 09:00 pm</span>
              </li>
            ))}
          </ul>
        </div>

        {/* 4️⃣ Services */}
        <div className="flex flex-col w-full">
          <h1 className="text-gray-800 font-semibold text-2xl mb-7">Services</h1>
          <ul className="space-y-6 text-gray-700">
            <li className="flex gap-2 hover:text-blue-500 cursor-pointer items-center"><ChevronRight size={16}/>Primary Health</li>
            <li className="flex gap-2 hover:text-blue-500 cursor-pointer items-center"><ChevronRight size={16}/>Emotional Wellness</li>
            <li className="flex gap-2 hover:text-blue-500 cursor-pointer items-center"><ChevronRight size={16}/>Medication Renewal</li>
            <li className="flex gap-2 hover:text-blue-500 cursor-pointer items-center"><ChevronRight size={16}/>Health Screening</li>
            <li className="flex gap-2 hover:text-blue-500 cursor-pointer items-center"><ChevronRight size={16}/>Consultation</li>
          </ul>
        </div>

      </div>
      <div className=' mt-10 md:mt-30 border border-gray-100 w-[85%] mx-auto'></div>
      <div className='justify-center items-center text-sm md:text-md flex my-10 text-gray-500'>
Copyright ©2025 CuraHealth. All Rights Are preserved 
      </div>
    </section>
  );
}

export default Footer;
