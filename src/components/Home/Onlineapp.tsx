import React from "react";
import { mockup1, shapebg } from "@/assets/Home";
import CommonBreadcrumb from "../common components/CommonBreadcrumb";

const data = {
  cont1: "PAYONLINE APP",
  cont2: "Making life easier for all",
  cont3: "employees",
  cont4: "",
};

export default function Onlineapp() {
  return (
    <section className="relative h-screen p-6 ">
      <img
        src={shapebg.src}
        alt="Background"
        className="absolute top-0 left-0 w-full h-screen object-cover"
      />
      <div className="relative flex items-center justify-center w-full h-full">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center justify-start">
            <div className="text-gray-600 space-y-2 py-6">
              <div className="justify-start">
                <CommonBreadcrumb data={data} />
              </div>
              <p className="text-sm md:text-base leading-relaxed p-6" >
                Utkal Smart offers a cutting-edge, all-in-one payroll software
                solution designed to simplify and streamline payroll processes
                for businesses of all sizes. Our user-friendly interface and
                comprehensive features cater to every aspect of payroll
                management, ensuring a hassle-free experience from onboarding to
                employee payouts.
              </p>
              <div className="flex flex-col md:flex-row gap-4 justify-center">
                <button className="bg-blue-500 hover:bg-blue-950 text-white font-bold py-2 px-4 md:py-3 md:px-6 rounded-full">
                  Google Play
                </button>
                <button className="bg-red-600 hover:bg-blue-950 text-white font-bold py-2 px-4 md:py-3 md:px-6 rounded-full">
                  Apple Store
                </button>
              </div>
            </div>
            <div className="flex justify-center items-center rounded-lg py-24">
              <img
                src={mockup1.src}
                alt="Service Image"
                className="w-full"
              />
            </div>
          </div>
      </div>
    </section>
  );
}
