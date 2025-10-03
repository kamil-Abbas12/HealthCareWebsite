// components/Appointment.jsx
"use client";

import React, { useState } from "react";
import Image from "next/image";

const doctors = [
  { value: "", label: "Select a Doctor" },
  { value: "dr-emily-hart", label: "Dr. Emily Hart – General Practitioner" },
  { value: "dr-oliver-weston", label: "Dr. Oliver Weston – Cardiologist" },
  { value: "dr-charlotte-hughes", label: "Dr. Charlotte Hughes – Dermatologist" },
  { value: "dr-henry-brook", label: "Dr. Henry Brook – Paediatrician" },
];

const services = [
  { value: "", label: "Select a Service" },
  { value: "general-health-check", label: "General Health Check" },
  { value: "cardiac-screening", label: "Cardiac Screening" },
  { value: "dermatology-consultation", label: "Dermatology Consultation" },
  { value: "paediatric-care", label: "Paediatric Care" },
];

const specialists = [
  { value: "", label: "Select a Specialist" },
  { value: "general-practitioner", label: "General Practitioner" },
  { value: "cardiologist", label: "Cardiologist" },
  { value: "dermatologist", label: "Dermatologist" },
  { value: "paediatrician", label: "Paediatrician" },
];

export default function Appointment() {
  const [doctor, setDoctor] = useState("");
  const [service, setService] = useState("");
  const [specialist, setSpecialist] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setDoctor("");
    setService("");
    setSpecialist("");
    e.target.reset();
  };

  return (
    <section
      id="appointment"
      className="w-full bg-gray-800 py-10 px-4 md:px-5 md:pt-20 lg:px-20 pb-0 "
    >
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between  gap-10">
        {/* Form Section */}
        <div className="w-full lg:w-1/2 bg-white p-6 md:p-10 rounded-lg shadow-lg">
          <h1 className="text-2xl md:text-4xl font-bold text-center text-gray-900 mb-4">
            Make An Appointment
          </h1>
          <h3 className="text-base md:text-lg text-center text-gray-700 mb-8">
            Accessible Online — Anytime, Anywhere
          </h3>

          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6"
          >
            {/* Name */}
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              className="w-full rounded-lg border border-gray-300 p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              required
            />

            {/* Email */}
            <input
              type="email"
              name="email"
              placeholder="Email"
              className="w-full rounded-lg border border-gray-300 p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              required
            />

            {/* Date */}
            <input
              type="date"
              name="date"
              className="w-full rounded-lg border border-gray-300 p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              required
            />

            {/* Doctor */}
            <select
              value={doctor}
              onChange={(e) => setDoctor(e.target.value)}
              className="w-full cursor-pointer rounded-lg border border-gray-300 p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              required
            >
              {doctors.map((doc) => (
                <option key={doc.value} value={doc.value} disabled={doc.value === ""}>
                  {doc.label}
                </option>
              ))}
            </select>

            {/* Service */}
            <select
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="w-full cursor-pointer rounded-lg border border-gray-300 p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              required
            >
              {services.map((ser) => (
                <option key={ser.value} value={ser.value} disabled={ser.value === ""}>
                  {ser.label}
                </option>
              ))}
            </select>

            {/* Specialist */}
            <select
              value={specialist}
              onChange={(e) => setSpecialist(e.target.value)}
              className="w-full cursor-pointer rounded-lg border border-gray-300 p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              required
            >
              {specialists.map((spec) => (
                <option key={spec.value} value={spec.value} disabled={spec.value === ""}>
                  {spec.label}
                </option>
              ))}
            </select>

            {/* Submit Button */}
            <button
              type="submit"
              className="col-span-1 sm:col-span-2 w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-gray-900 transition duration-300"
            >
              Submit Appointment
            </button>
          </form>
        </div>

        {/* Image Section */}
        <div className="w-full md:w-1/2 flex justify-center items-center  pb-0">
          <Image
            src="/team1.png"
            width={600}
            height={600}
            alt="team"
            className="w-full h-auto max-h-[600px] rounded-lg object-cover mb-0 pb-0"
          />
        </div>
      </div>
    </section>
  );
}
