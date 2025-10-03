import Image from "next/image";
import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBedPulse, faHandHoldingMedical, faKitMedical, faUserDoctor } from "@fortawesome/free-solid-svg-icons";
const about = () => {
  return (
    <section
    id="about"
    className="w-full h-full   flex flex-row   lg:-mt-40 bg-gray-100 px-2 md:px-0 ">
      <div className="items relative w-full h-auto flex   flex-col md:mx-20 lg:mx-0  mt-10   container lg:justify-between lg:flex-row  ">
<div className="pic sticky lg:top-[10vh] w-full  lg:w-1/2 flex flex-col space-y-3 lg:space-y-10 md:pl-10 md:pt-10 lg:pl-20  lg:pt-20   lg:self-start  ">
          <div className="text bg-white  rounded-full w-fit  px-4 py-2 lg:w-1/4   ">
            <h1 className="text-gray-950 text-center w-full  ">About Us</h1>
          </div>

          <div className="text text-lg md:text-4xl w-full h-full ">
            Empowering healthier tomorrow through advanced medical innovation
          </div>
          <div className="w-full h-full relative items-start lg:h-full  md:pr-0  ">
            <Image
              src="/doctors.jpg"
              alt="doctors"
              width={900}
              height={900}
              className="md:object-cover  object-contain  "
            />
          </div>
        </div>

        <div className=" w-full  h-full  my-5  flex flex-col  md:my-10 md:ml-10 lg:ml-0 md:mx-10 md:w-fit lg:my-50  lg:w-1/2 px-2  lg:px-10     space-y-5   ">
          <div className="bg-white w-full  lg:w-auto  md:h-[300px] h-auto space-y-5 md:py-15 md:px-10  px-5 py-10 rounded-md">
      <FontAwesomeIcon icon={faHandHoldingMedical} className="text-blue-500 text-4xl " />
            <h1 className="text-2xl  text-gray-950">Patients Care </h1>
            <p className="md:text-lg text-md text-gray-500">We are transforming healthcare with innovative technology and compassionate care. Our mission is to improve lives and build a healthier future for everyone.</p>
          </div>
             <div className="bg-white md:w-auto md:h-[300px] w-full h-auto md:space-y-5 md:py-15 space-y-5 py-10 md:px-10 px-5 rounded-md">
      <FontAwesomeIcon icon={faKitMedical} className="text-blue-500 text-4xl" />
            <h1 className="text-2xl text-gray-950">First Aid & Emergency Care </h1>
            <p className="md:text-lg text-md text-gray-500">Our trained medical team ensures that essential care is delivered quickly and effectively before advanced treatment is available, giving every individual the best chance for a safe recovery.</p>
          </div>
           <div className="bg-white w-auto md:h-[300px] h-auto space-y-5 md:py-15 py-10 md;px-10 px-5 rounded-md">
      <FontAwesomeIcon icon={faBedPulse} className="text-blue-500 text-4xl" />
            <h1 className="text-2xl text-gray-950">Advanced Patient Monitoring</h1>
            <p className="md:text-lg text-md text-gray-500">Our advanced technology tracks vital signs in real time, enabling early detection of health changes and allowing our medical team to respond quickly and effectively.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default about;
