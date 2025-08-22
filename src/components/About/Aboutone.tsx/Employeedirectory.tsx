import {  employeeon } from "@/assets/About";
import CommonBreadcrumb from "@/components/common components/CommonBreadcrumb";
import React from "react";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { shapebg } from "@/assets/Home";

const data = {
  cont1: "Employee Directory",
  cont2: " Comprehensive employee",
  cont3: "can work for you",
};

const items = [
  { title: "Comprehensive directory for quick access to employee details" },
  { title: "View contact info, job titles, departments, and more." },
  { title: "Confidential information is accessible only by authorised personnel." },
  { title: "Simplifies HR processes and enhances data security and privacy." },
];


export default function Employeedirectory() {
  return (
    <section className="py-10">
    <div className="relative w-full flex flex-col md:flex-row items-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={shapebg.src}
          alt="Background"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="relative w-full md:w-1/2 p-4 md:p-10 z-10">
        <img
          src={employeeon.src}
          alt="Employee"
          className="rounded-lg w-full h-96 md:h-full object-cover"
        />
      </div>

      <div className="relative w-full md:w-1/2 p-4 md:p-10 z-10">
        <CommonBreadcrumb data={data} />
        <p className="text-gray-700 mt-2 text-xl md:text-xl leading-loose">
        With Utkal Smart, accessing employee information is easier than ever with
        our comprehensive employee directory feature.
        </p>
        <div className="mt-2 grid grid-cols-1 gap-2 sm:gap-4 p-3 sm:p-5">
          {items.map(({ title }) => (
            <div key={title} className="flex items-center">
              <CheckCircleIcon className="fill-green-600 mr-2 sm:mr-3" />
              <span>{title}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
    </section>
  )
}
