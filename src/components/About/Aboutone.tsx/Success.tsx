import CommonBreadcrumb from '@/components/common components/CommonBreadcrumb';
import { teamMemberArr } from '@/utils/Home';
import Link from 'next/link';
import React from 'react';

const data = {
  cont1: "PEOPLE BEHIND THE SUCCESS",
  cont2: "Meet our Expert People",
  cont3: "of UTKALSMART",
  cont4: "",
};

export default function Success() {
  return (
    <section className="py-10">
      <CommonBreadcrumb data={data} />
      <div className="flex justify-center items-center py-8 md:py-12 bg-white">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6 md:gap-8">
          {teamMemberArr.map((item, index) => (
            <div key={index} className="flex flex-col items-center text-center">
              <div className="relative">
                <img
                  src={item.imgSrc.src}
                  alt={item.name}
                  className="w-32 h-32 sm:w-36 sm:h-36 md:w-40 md:h-40 rounded-full object-cover transform transition-transform duration-500 hover:scale-105"
                />
                {/* Use Link component directly without wrapping it in an <a> tag */}
                <Link href={item.linkedinUrl}>
                  <div className="absolute bottom-2 right-2 bg-white rounded-full p-2 hover:bg-blue-500 cursor-pointer">
                    <item.icon className="text-gray-800 hover:text-white" />
                  </div>
                </Link>
              </div>
              <h2 className="mt-4 text-lg sm:text-xl font-bold">{item.name}</h2>
              <p className="text-gray-500 text-sm sm:text-base">{item.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
