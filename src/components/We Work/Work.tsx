import { work1 } from "@/assets/We Work";
import PeopleRoundedIcon from "@mui/icons-material/PeopleRounded";
import LaptopRoundedIcon from "@mui/icons-material/LaptopRounded";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import DragHandleIcon from "@mui/icons-material/DragHandle";
import React from "react";
import CommonBreadcrumb from "../common components/CommonBreadcrumb";

const data = {
  cont1: "HOW IT WORKS",
  cont2: "See how our flexible solution",
  cont3: "can work for you",
  cont4: "",
};

export default function Work() {
  return (
    <div className="container p-4 md:p-20">
      <div className="flex flex-col md:flex-row items-center">
        <div className="w-full md:w-1/2 p-4 md:p-10">
          <img
            src={work1.src}
            alt=""
            className="rounded-lg w-full h-96 md:h-full object-cover"
          />
        </div>
        <div className="w-full md:w-1/2 p-4 md:p-10">
          <CommonBreadcrumb data={data} />
          <p className="text-gray-700 mb-4 text-xl md:text-xl  leading-loose">
            Utkal Smart offers a cutting-edge, all-in-one payroll software
            solution designed to simplify and streamline payroll processes for
            businesses of all sizes. Our user-friendly interface and
            comprehensive features cater to every aspect of payroll management,
            ensuring a hassle-free experience from onboarding to employee
            payouts.
          </p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-center items-center mt-2">
        <div className="bg-blue-600 text-white p-12 rounded-lg  flex flex-row items-center -mr-4 -ml-5">
          <PeopleRoundedIcon className="text-6xl mb-4" />
          <span className="text-2xl font-semibold text-right ml-4">
            Our People
          </span>
        </div>
        <AddCircleIcon className="bg-white text-7xl  rounded-full  text-blue-600 p-3 z-10" />
        <div className="bg-blue-600 text-white p-12 rounded-lg flex flex-row items-center -ml-4 -mr-5">
          <LaptopRoundedIcon className="text-6xl mb-4 " />
          <span className="text-2xl font-semibold text-right ml-4 ">
            Our Technology
          </span>
        </div>
        <DragHandleIcon className="bg- white text-7xl  rounded-full  text-blue-600 p-3 z-10" />
        <div className="bg-blue-600 text-white p-12 rounded-lg flex flex-row items-center -ml-5">
          <CheckCircleOutlineRoundedIcon className="text-6xl mb-4" />
          <span className="text-2xl font-semibold text-right ml-4">
            Your Solution
          </span>
        </div>
      </div>
    </div>
  );
}
