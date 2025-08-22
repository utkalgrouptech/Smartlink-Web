import React from "react";

type prop = {
  data: {
    cont1: string;
    cont2: string;
    cont3: string;
    
  };
};
export default function CommonBreadcrumb({ data }: prop) {
  return (
    <div className="flex flex-col justify-center items-center ">
      <div className="flex gap-3 flex-col text-center">
        <h1 className="place-items-center text-blue-600 font-semibold hover:text-[#ee3234]">
          {data.cont1}
        </h1>

        <h1 className="text-3xl font-bold text-blue-950 hover:text-[#ee3234]">
          {data.cont2}
        </h1>
        <h1 className="text-3xl font-bold text-blue-950 hover:text-[#ee3234]">
          {data.cont3}
        </h1>
        {/* <h1 className="text-3xl font-bold text-blue-950 hover:text-[#ee3234]">
          {data.cont4}
        </h1> */}
      </div>
    </div>
  );
}
