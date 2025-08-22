import { testi21m } from "@/assets/About";
import React from "react";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import FormatQuoteIcon from "@mui/icons-material/FormatQuote";
import { videoArr } from "@/utils/Home";

export default function Videosection() {
  return (
    <section className="relative w-full h-full bg-slate-50">
      <div className="relative">
        <img src={testi21m.src} alt="" className="w-full h-screen object-cover" />
        <div className="absolute inset-0 bg-blue-950 opacity-90 flex items-center justify-center">
          <div className="flex flex-col md:flex-row items-center justify-center w-full h-screen p-6 md:p-10">
            <div className="flex flex-col justify-center items-start text-white p-6 md:p-10 md:ml-20 lg:ml-40 w-full md:w-1/2">
              <FormatQuoteIcon className="text-white text-4xl md:text-6xl text-opacity-80 p-2" />
              <p className="text-lg md:text-2xl lg:text-3xl leading-relaxed md:leading-loose">
                Payroll has to be done right. If the client has problems with
                Manpower Management and execute payroll, we will be the First Choice.
                SMARTLINK will makes you Everything is done perfectly.
              </p>
              <div className="mt-6 md:mt-10">
                <h1 className="text-lg md:text-xl font-semibold">
                  - Suresh Mishra, CEO
                </h1>
                <h1 className="text-sm md:text-base font-semibold leading-relaxed md:leading-loose mt-4 md:mt-10">
                  Utkalsmart Private.Limited, <br />
                  Solutions: Manpower Management & Payroll Management
                </h1>
              </div>
            </div>
            
          </div>
        </div>
      </div>
      {/* <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4  p-4 md:p-10 lg:p-20">
        {videoArr.map((item, index) => (
          <div key={index} className="flex justify-center items-center group">
            {item.image && (
              <img
                src={item.image.src}
                className="rounded w-full cursor-pointer group-hover:opacity-80 transition-opacity duration-300"
              />
            )}
          </div>
        ))}
      </div> */}
    </section>
  );
}
