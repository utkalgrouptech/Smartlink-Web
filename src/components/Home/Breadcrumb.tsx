import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { sliderArr } from "@/utils/Home";
import Link from "next/link";

const settings = {
  dots: false,
  fade: true,
  infinite: true,
  speed: 500,
  slidesToShow: 1,
  slidesToScroll: 1,
  waitForAnimate: true,
  autoplay: true,
  autoplaySpeed: 5000,
};

export default function Breadcrumb() {
  return (
    <section className="w-full h-full overflow-hidden">
      <Slider {...settings}>
        {sliderArr.map((item, index) => (
          <div key={index} className="relative w-full h-screen">
            <img
              src={item.img.src}
              alt={`Slide ${index + 1}`}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50">
              <div className="main-container px-4 sm:px-6 lg:px-8 xl:px-20 text-left text-white">
                <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-7xl font-bold mb-4 ">
                  Payroll &<br /> HR Solutions
                </h1>
                <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl mb-6">
                  to take your business further
                </p>
                <Link href="/contact">
                  <button className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 sm:py-3 px-4 sm:px-6 rounded-full">
                    REQUEST FOR DEMO
                  </button>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </section>
  );
}
