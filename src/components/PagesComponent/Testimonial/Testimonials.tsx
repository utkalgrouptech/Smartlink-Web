import { testimonialArr } from '@/utils/Home';
import React from 'react';

export default function Testimonials() {
  return (
    <div className="bg-white px-4 py-8">
      <div className="flex flex-wrap justify-center md:ml-20">
        {testimonialArr.map((item, index) => (
          <div
            key={index}
            className="w-full sm:w-1/2 lg:w-1/3 p-4"
          >
            <div className="bg-blue-50 border border-transparent rounded-lg shadow-md p-6 sm:p-8 md:p-10 w-full h-auto md:h-96 hover:bg-blue-500 hover:text-white transition-colors flex flex-col justify-center items-center">
              <div className="text-left text-gray-700 hover:text-white">
                <p className="text-base sm:text-lg leading-loose p-4 sm:p-6 md:p-10">{item.paragraph}</p>
                <div className="flex justify-center items-center mt-4">
                  <img src={item.image.src} className="rounded-full w-12 h-12" alt={item.name} />
                  <div className="ml-4">
                    <h1 className="text-blue-600 font-semibold text-sm sm:text-base hover:text-white">{item.name}</h1>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
