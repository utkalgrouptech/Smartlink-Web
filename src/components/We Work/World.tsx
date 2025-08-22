import { homepage, jyoti, work21, work22 } from "@/assets/We Work";
import React, { useState } from "react";
import CommonBreadcrumb from "../common components/CommonBreadcrumb";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import DragHandleIcon from "@mui/icons-material/DragHandle";
import Image from "next/image";
import { ph2, ph3, team } from "@/assets/OurSolution";
import Link from "next/link";

const data = {
  cont1: "WE DO MORE FOR YOUR `ORGANIZATION`",
  cont2: "SMARTLINK payroll and HR",
  cont3: "For your business",
  cont4: "",
};

const items = [
  { title: "Payroll" },
  { title: "HR Records" },
  { title: "Time & Attendance" },
  { title: "Benefits Admin" },
  { title: "Hiring & Onboarding" },
  { title: "Retirement Services" },
  { title: "Applicant Tracking" },
  { title: "Reporting & Analytics" },
];

export default function World() {
  const [activeButton, setActiveButton] = useState(0);
  return (
    <div className="bg-white p-6 md:p-14 relative">
      <CommonBreadcrumb data={data} />
      <nav className="bg-white py-6 w-full mt-5">
        <div className="flex flex-col md:flex-row justify-center gap-6">
          <button
            className={`px-7 py-3 rounded-full focus:outline-none ${
              activeButton === 1
                ? "bg-red-500 text-white"
                : "bg-gray-300 text-black"
            }`}
            onClick={() => setActiveButton(1)}
          >
            1-10 Employees
          </button>
          <button
            className={`px-7 py-3 rounded-full focus:outline-none ${
              activeButton === 2
                ? "bg-red-500 text-white"
                : "bg-gray-300 text-black"
            }`}
            onClick={() => setActiveButton(2)}
          >
            11-30 Employees
          </button>
          <button
            className={`px-7 py-3 rounded-full focus:outline-none ${
              activeButton === 3
                ? "bg-red-500 text-white"
                : "bg-gray-300 text-black"
            }`}
            onClick={() => setActiveButton(3)}
          >
            30-100 Employees
          </button>
          <button
            className={`px-7 py-3 rounded-full focus:outline-none ${
              activeButton === 4
                ? "bg-red-500 text-white"
                : "bg-gray-300 text-black"
            }`}
            onClick={() => setActiveButton(4)}
          >
            More than 100 Employees
          </button>
        </div>
      </nav>

      <div className="flex flex-col lg:flex-row p-6 lg:p-10 space-y-8 lg:space-y-0 lg:space-x-8 relative">
        <div className="flex flex-col w-full lg:w-2/3 space-y-8 relative">
          <div className="bg-blue-50 rounded-lg flex flex-col lg:flex-row p-6 space-y-6 lg:space-y-0 lg:space-x-6 relative">
            <img
              src={work21.src}
              alt="Our people"
              className="rounded-lg w-full lg:w-1/3 object-cover"
            />
            <div className="flex flex-col justify-center text-center lg:text-left">
              <h2 className="text-2xl font-bold">Our people</h2>
              <h3 className="text-blue-600 mt-3">Dedicated HR professional</h3>
              <p className="mt-4 leading-loose text-base">
                As Mrs.Jyoti took on more HR responsibilities, she enlisted the
                help of a HR expert, Mr.Sarat, who is a dedicated resource for
                employment related needs.
              </p>
              <h1 className="text-red-600 mt-4 block text-base underline hover:text-black">
                LEARN ABOUT OUR SCALABLE HR SUPPORT
              </h1>
            </div>
            <AddCircleIcon className="text-blue-600 p-3 absolute  z-10 lg:left-[48%] lg:top-[91%]  left-[40%]  top-[93%] bg-white rounded-full text-6xl lg:text-7xl" />
          </div>

          <div className="bg-blue-50 rounded-lg flex flex-col lg:flex-row p-6 space-y-6 lg:space-y-0 lg:space-x-6 relative">
          <div className="flex justify-center items-center lg:w-1/2">
            <div className="relative w-full max-w-md">
              <Image
                src={homepage.src}
                alt="Laptop mockup"
                width={600}
                height={400}
                className="shadow-2xl rounded-2xl transition-transform duration-300 ease-in-out transform hover:scale-105"
              />
              <Image
                src={ph2.src}
                alt="Mobile mockup"
                width={75}
                height={100}
                className="absolute right-0 bottom-0 transform translate-x-4 translate-y-4 shadow-2xl rounded-2xl transition-transform duration-300 ease-in-out hover:scale-105"
              />
            </div>
          </div>
            <div className="flex flex-col justify-center text-center lg:text-left">
              <h2 className="text-2xl font-bold">Our technology</h2>
              <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-4">
                {items.map(({ title }) => (
                  <div key={title} className="flex items-center">
                    <CheckCircleIcon className="fill-red-600 mr-3" />
                    <span className="text-base">{title}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="relative w-full lg:w-1/3 bg-blue-50 p-6 rounded-lg flex flex-col justify-center text-center lg:text-left">
          <h2 className="text-xl font-bold mb-10">SMARTLINK PAYROLL solution</h2>
          <p className="mt-4 text-xl font-serif leading-loose">
            SMARTLINK Payroll solution has simplified People Management tremendously.
            It started to conduct an HR assessment
            and create a program for Organization to manage employees more
            effectively. When HR-related questions crop up, all Quories has to
            do is call or text our support (Utkalsmart.com) for help.
          </p>
          <Link href="/contact">
          <button className="mt-10 bg-red-600 hover:bg-blue-950 text-white py-3 px-4 rounded-full text-base">
            CREATE YOUR SOLUTION
          </button>
          </Link>
          <DragHandleIcon className="text-blue-600 p-3  absolute right-[41%] lg:right-[96%] -top-10  lg:top-64 bg-white rounded-full text-6xl lg:text-7xl " />
        </div>
      </div>
    </div>
  );
}


