import { solutionArr } from '@/utils/Home';
import React, { useState } from 'react';
import CommonBreadcrumb from '../common components/CommonBreadcrumb';

const data = {
  cont1: "SOLUTIONS BY BUSINESS SIZE",
  cont2: "HR solutions that grow with",
  cont3: "your business",
  cont4:""
};

export default function Solution() {
  // State to manage visibility of paragraphs
  const [expanded, setExpanded] = useState<number | null>(null);

  const handleReadMore = (index: number) => {
    // Toggle the visibility of the paragraph
    setExpanded(expanded === index ? null : index);
  };

  return (
    <div className="bg-white px-4 py-4">
      <CommonBreadcrumb data={data} />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4 p-8">
        {solutionArr.slice(0, 4).map((item, index) => (
          <div
            key={index}
            className="flex flex-col justify-center items-center w-full text-blue-800 hover:bg-blue-500 hover:text-white border shadow-md p-4"
          >
            <div className="container py-4 flex flex-col items-center">
              <div className="flex flex-col md:flex-row items-center mt-4 relative">
                <img
                  src={item.image.src}
                  className="rounded-full w-40 h-40 mb-10 mt-4 justify-start"
                />
                <div className="text-center md:text-left p-5">
                  <h1 className="text-base font-semibold">
                    {item.title}
                  </h1>

                  {/* Conditionally render the paragraph */}
                  <p className="text-xl font-bold leading-loose py-3">
                    {expanded === index
                      ? item.paragraph
                      : `${item.paragraph.slice(0, 100)}...`}
                  </p>

                  {/* Read more button */}
                  <button
                    className="text-base font-semibold underline mt-6 hover:text-white text-blue-950"
                    onClick={() => handleReadMore(index)}
                  >
                    {expanded === index ? 'READ LESS' : 'READ MORE'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
