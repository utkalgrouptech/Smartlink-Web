import React from "react";
import Link from "next/link";
import { solutionbyArr } from "@/utils/Home";
import { sbg1 } from "@/assets/Home";

export default function SolutionByIndustry() {
  return (
    <section className="flex flex-col items-center py-12">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 px-4">
        {solutionbyArr.map((card, index) => (
          <div
            key={index}
            className="relative shadow-lg rounded-lg overflow-hidden group"
          >
            <img
              src={card.imgSrc.src}
              alt={card.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"/>
          
            <div className="absolute inset-0 flex flex-col justify-between items-center  text-white bg-black bg-opacity-50   transition-opacity duration-500 transform group-hover:opacity-100 group-hover:translate-y-0">
              <h2 className="text-2xl font-bold mt-4">{card.title}</h2>
              <Link href="#">
                <span className=" text-base font-semibold underline hover:text-red-500 " >
                  LEARN MORE
                </span>
              </Link>
            </div>
          </div>
        ))}
      <div className="relative col-span-1 sm:col-span-2 md:col-span-3 lg:col-span-4 h-64 p-5">
  <img
    src={sbg1.src}
    alt=""
    className="absolute inset-0 w-full h-full object-cover rounded"
  />
  <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
    <h1 className="text-white text-sm sm:text-lg md:text-xl lg:text-2xl font-bold mb-2">
      BY ROLE
    </h1>
    <p className="text-white text-base sm:text-lg md:text-2xl lg:text-3xl leading-loose font-bold mb-2">
      Learn how SMARTLINK and HR <br className="hidden sm:block" /> software can help everyone.
    </p>
    <div className="flex mt-2 gap-2 justify-center">
      <button className="bg-red-500 hover:bg-blue-950 text-white py-2 px-4 sm:px-6 lg:px-8 rounded-full">
        SWITCH TO ROLES
      </button>
    </div>
  </div>
</div>

      </div>
    </section>
  );
}
