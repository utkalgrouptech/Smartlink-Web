import { cardArr } from '@/utils/Home';
import FactoryIcon from '@mui/icons-material/Factory';
import PersonIcon from '@mui/icons-material/Person';
import ApartmentIcon from '@mui/icons-material/Apartment';
import React from 'react';

export default function Cardsection() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 p-6 sm:p-10 md:p-20">
      {cardArr.map((item, index) => (
        <div
          key={index}
          className="flex flex-col justify-between w-full text-black border py-8 sm:py-10 md:py-12 shadow-md p-6 sm:p-8"
        >
          <div className="flex justify-center items-center mb-4">
            {index === 0 && <FactoryIcon className="text-blue-800 text-5xl sm:text-6xl md:text-7xl" />}
            {index === 1 && <PersonIcon className="text-blue-800 text-5xl sm:text-6xl md:text-7xl" />}
            {index === 2 && <ApartmentIcon className="text-blue-800 text-5xl sm:text-6xl md:text-7xl" />}
          </div>
          <div className="flex flex-col items-center p-4 sm:p-5">
            <div className="text-center">
              <h1 className="text-xl sm:text-2xl font-semibold">
                {item.title}
              </h1>
              <p className="text-base sm:text-lg md:text-xl font-serif leading-loose text-gray-600 py-4 sm:py-6 md:py-8">
                {item.paragraph}
              </p>
              <h1 className="text-sm sm:text-base font-semibold underline text-red-500 hover:text-blue-950">
                READ MORE
              </h1>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
