import React from 'react';
import { useRouter } from "next/router";
import { iconsArr } from "@/utils/Home";
import CommonBreadcrumb from '@/components/common components/CommonBreadcrumb';

const data = {
  cont1: "WE DO MORE FOR YOUR WORLD",
  cont2: "All-in-one payroll and HR",
  cont3: "your business",
  cont4: ""
};

export default function Payroll() {
  const router = useRouter();
  const currentPath = router.pathname;

  return (
    <section className="flex flex-col main-container justify-center p-5 ">
      <CommonBreadcrumb data={data} />
      
      <div className="flex flex-wrap justify-center  gap-8 sm:gap-6 md:gap-10 p-5 sm:p-10">
        {iconsArr.map((item, index) => {
          const IconComponent = item.icon;

          return (
            <button
              key={index}
              className={`flex flex-col items-center bg-white rounded-full shadow-md transition-transform ease-in-out duration-500 hover:scale-105 hover:shadow-lg hover:bg-[#ee3234] ${
                currentPath === item.path ? "bg-blue-950" : ""
              }`}
              onClick={() => {
                router.push(`${item.path}`);
              }}
            >
              <div className="flex flex-col items-center p-4">
                <IconComponent className="text-6xl md:text-7xl lg:text-8xl text-blue-900 hover:text-white rounded-full" />
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
