import CommonBreadcrumb from "@/components/common components/CommonBreadcrumb";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import React, { useState } from "react";
import { tab1 } from "@/assets/OurSolution";

const data = {
  cont1: "ATTENDANCE SOFTWARE",
  cont2: "Time and attendance that",
  cont3: "gets results",

};

const points = [
  "Self-contained, state-of-the-art time clock",
  "Scalability of up to 500 employees per time clock",
  "The ability to connect up to 32 time clocks",
  "Employee self-enrollment",
  "Payroll integration",
  "Built-in backup camera to verify failed punches",
];

export default function Software() {
  const [activeButton, setActiveButton] = useState(0);

  return (
    <section className="p-4 sm:p-6 md:p-10 lg:p-20">
      <CommonBreadcrumb data={data} />
      <div className="py-4 bg-white">
        <div className="container flex justify-center md:justify-between px-4">
          <nav className="bg-white w-full mt-5">
            <div className="flex flex-col md:flex-row justify-center md:justify-center w-full ">
              <button
                className={`p-4 md:p-6 lg:p-8 rounded focus:outline-none transition-colors duration-300 ${
                  activeButton === 1
                    ? "bg-blue-600 text-white"
                    : "bg-gray-300 text-black"
                }`}
                onClick={() => setActiveButton(1)}
              >
                Online Timekeeping
              </button>
              <button
                className={`p-4 md:p-6 lg:p-8 rounded focus:outline-none transition-colors duration-300 ${
                  activeButton === 2
                    ? "bg-blue-600 text-white"
                    : "bg-gray-300 text-black"
                }`}
                onClick={() => setActiveButton(2)}
              >
                Time Clock
              </button>
              <button
                className={`p-4 md:p-6 lg:p-8 rounded focus:outline-none transition-colors duration-300 ${
                  activeButton === 3
                    ? "bg-blue-600 text-white"
                    : "bg-gray-300 text-black"
                }`}
                onClick={() => setActiveButton(3)}
              >
                InVision Iris Time Clock
              </button>
            </div>
          </nav>
        </div>
      </div>

      <section className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 mt-10 max-w-5xl px-4">
        <div className="rounded-lg overflow-hidden">
          <img
            src={tab1.src}
            alt="Image"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="space-y-4">
          <p className="text-sm sm:text-base font-mono leading-loose text-gray-600">
            Time tracking can be a thankless and stressful job, with all that
            data entry, countless reminders, and keeping a wary eye on employees
            who might bend the rules. Gain back that time - and your sanity -
            while increasing the accuracy of your payroll, with the versatile
            Payonline TrueShift employee time clock.
          </p>
          <ul className="space-y-2">
            {points.map((point) => (
              <li key={point} className="flex items-start">
                <CheckCircleIcon className="text-red-600 mr-2" />
                <span className="text-sm sm:text-base text-gray-600 font-mono">
                  {point}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </section>
  );
}
