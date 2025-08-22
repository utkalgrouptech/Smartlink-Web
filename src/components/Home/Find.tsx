

import React from "react";
import { mockup2, shapebg } from "@/assets/Home";
import CommonBreadcrumb from "../common components/CommonBreadcrumb";

const data = {
  cont1: "FIND YOUR SOLUTION",
  cont2: "Speak with a payonline",
  cont3: "representative today!",
  cont4: ""
};

export default function Find() {
  return (
    <section className="relative p-6">
      <img
        src={shapebg.src}
        alt="Background"
        className="absolute top-0 left-0 w-full h-full object-cover"
      />
      <div className="relative flex items-center justify-center w-full h-full p-6 lg:p-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Text Section */}
          <div className="text-gray-600 space-y-6 py-6 md:py-12">
            <CommonBreadcrumb data={data} />
            <div className="flex justify-center">
              <button className="bg-red-600 hover:bg-blue-950 text-white font-bold py-3 px-6 rounded-full transition-colors duration-300">
                LET{`'`}S GET STARTED
              </button>
            </div>
          </div>

          {/* Image Section */}
          <div className="flex justify-center items-center rounded-lg overflow-hidden">
            <img
              src={mockup2.src}
              alt="Service Image"
              className="w-full h-auto max-w-lg md:max-w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
