import React, { useState } from "react";

import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { solutionArr1 } from "@/utils/solutions";



export default function Allinone() {
  const [activeIndex, setActiveIndex] = useState<number>(0)
  return (
    <section className="h-screen w-full flex flex-col gap-6 p-20">
      <div className="w-full flex items-center justify-center gap-12">
        {
          solutionArr1.map((item, index)=>(
            <span className="flex flex-col items-center justify-center gap-2" onClick={()=>{setActiveIndex(index)}} key={item?.id}>
              {item?.icon}
            <p className="text-xl font-bold text-black">{item?.iconTitle}</p>
            </span>
          ))
        }
      </div>
      <div className="w-full flex items-start justify-center gap-6 p-10">
      
        <div className="w-full ">
          <h2 className="text-2xl font-bold uppercase text-blue-800">{solutionArr1[activeIndex]?.content?.heading}</h2>
          <h2 className="text-2xl font-bold mt-2">{solutionArr1[activeIndex]?.content?.title}</h2>
          <p className="leading-loose text-gray-500 mt-4">{solutionArr1[activeIndex]?.content?.paragraph}</p>
          <div className="w-full grid grid-cols-2 gap-3 mt-3">
  {
    solutionArr1[activeIndex]?.content?.list?.map((innerItem) => (
      <div key={innerItem?.id} className="flex items-start">
        <CheckCircleIcon className="text-green-600 mr-2 sm:mr-3" />
        <li className="list-none">{innerItem?.point}</li>
      </div>
    ))
  }
</div>

        </div>

        <div className="w-full">
          <img src={solutionArr1[activeIndex]?.content?.img?.src} alt="" />
        </div>
      </div>

    </section>
  );
}
