import { articleArr } from '@/utils/Home';
import React from 'react';
import CommonBreadcrumb from '../common components/CommonBreadcrumb';
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";

const data = {
  cont1: "BLOG POSTS",
  cont2: "Payonline latest articles",
  cont3: "for you",
  cont4: ""
};

export default function Article() {
  return (
    <section className="main-container bg-white px-4 py-12">
      <CommonBreadcrumb data={data} />
      <div className=" sm:p-5 md:p-20">
      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {articleArr.map((item, index) => (
          <div
            key={index}
            className="flex flex-col justify-between text-blue-800 border shadow-md p-4 rounded-lg hover:bg-blue-500 hover:text-white transition-colors duration-300"
          >
            <div className="flex flex-col items-center text-center p-4">
              <h1 className="text-lg font-semibold">{item.title}</h1>
              <p className="text-base font-bold leading-loose text-black mt-2 mb-4">
                {item.paragraph}
              </p>
              <h1 className="text-base underline cursor-pointer">Read More</h1>
            </div>
          </div>
        ))}
      </div>

      {/* Second Section: Image Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
        {articleArr.map((item, index) => (
          <div
            key={index}
            className="relative flex justify-center items-center group"
          >
            {item.image && (
              <img
                src={item.image.src}
                alt={item.title}
                className="rounded-lg w-full h-auto object-cover cursor-pointer"
              />
            )}
            <button className="absolute bg-white bg-opacity-75 text-blue-950 hover:bg-blue-700 hover:text-white py-2 px-4 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <ArrowForwardRoundedIcon />
            </button>
          </div>
        ))}
      </div>
      </div>
    </section>
  );
}
