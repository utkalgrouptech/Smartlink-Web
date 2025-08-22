
import React, { useState } from "react";
import { payrollArr } from "@/utils/Home";
import CommonBreadcrumb from "../common components/CommonBreadcrumb";
import { useRouter } from "next/router";
import Link from "next/link";

const data = {
  cont1: "WE DO MORE FOR YOUR WORLD",
  cont2: "SMARTLINK Payroll Management System",
  cont3: "For All HR Needs",
  cont4: "",
};

export default function Payroll() {
  const [activeIndex, setActiveIndex] = useState<any>(0);
  const router = useRouter();
  const currentPath = router.pathname;

  return (
    <section className="flex flex-col main-container justify-between py-12 px-4 shadow-md md:p-20 lg:p-20">
      <CommonBreadcrumb data={data} />

      <div className="flex flex-wrap justify-center  gap-10 p-5">
        {payrollArr.map((item: any, index: number) => {
          const IconComponent = item.icon;
          return (
            <button
              key={index}
              className={`flex flex-col items-center bg-white rounded-full shadow-md transition-transform ease-in-out duration-500 hover:scale-105 hover:shadow-lg hover:bg-[#ee3234] ${
                currentPath === item.path ? "bg-blue-950" : ""
              }`}
              onClick={() => {
                setActiveIndex(index);
              }}
            >
              <div className="flex flex-col items-center p-4">
                <IconComponent className="text-6xl md:text-7xl lg:text-9xl text-blue-900 hover:text-white rounded-full" />
              </div>
            </button>
          );
        })}
      </div>

      <div className="flex flex-col bg-white rounded w-full sm:w-3/4 border border-gray-500 shadow-sm p-4 sm:p-6 md:ml-10 lg:ml-40 mt-8">
  <div className="flex flex-col lg:flex-row p-4 sm:p-6 lg:p-8 items-center lg:items-start">
    <div className="text-[#ee3234] text-6xl  rounded-full p-4 mb-6 lg:mb-0">
      {React.createElement(payrollArr[activeIndex].icon)}
    </div>
    <div className="flex flex-col p-4 lg:p-6 text-center lg:text-left">
      <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-4">
        {payrollArr[activeIndex].title}
      </h1>
      <p className="text-lg sm:text-xl md:text-lg mt-4 leading-loose">
        {payrollArr[activeIndex].paragraph}
      </p>
      <h1 className="text-base font-semibold underline mt-6 text-red-500 hover:text-blue-950">
        READ MORE
      </h1>
    </div>
  </div>
</div>

    </section>
  );
}
