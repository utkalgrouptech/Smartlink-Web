// import React from 'react';
// import CommonBreadcrumb from '../common components/CommonBreadcrumb';
// import { stepsArr } from '@/utils/Home';
// import ChatIcon from '@mui/icons-material/Chat';
// import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
// import HandshakeIcon from '@mui/icons-material/Handshake';
// import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
// import { shapebg } from '@/assets/Home';

// const data = {
//   cont1: "HOW SOLUTION WORKS",
//   cont2: "Let’s get started in 3 easy",
//   cont3: "steps",
  
// };

// export default function Steps() {
//   return (
//     <section className="relative h-screen p-6 ">
//       <img
//         src={shapebg.src}
//         alt="Background"
//         className="absolute top-0 left-0 w-full "
//       />
//       <div className=" absolute justify-center items-center text-blue-600">
//         <CommonBreadcrumb data={data}  />
//         <div className="flex flex-wrap justify-center p-20 mt-4 ">
//           {stepsArr.map((item, index) => (
//             <div
//               key={index}
//               className="flex flex-col justify-center items-center w-full lg:w-1/3 p-4 mt-4 "
//             >
//               <div className="flex justify-center items-center mb-4">
//                 {index === 0 && <ChatIcon className="text-blue-800 text-7xl" />}
//                 {index === 1 && <CalendarMonthIcon className="text-blue-800 text-7xl" />}
//                 {index === 2 && <HandshakeIcon className="text-blue-800 text-7xl" />}
//               </div>
//               <div className="text-center">
//                 <h1 className="text-blue-600 text-3xl font-bold mt-2 ">
//                   {item.title}
//                 </h1>
//                 <p className="text-2xl font-serif leading-loose mt-2">
//                   {item.description}
//                 </p>
//                 <div className="flex justify-center py-5">
//                 <button className=" hover:bg-green-600  bg-[#001328] text-white  justify-center py-2 px-5 ml-12 mr-12 rounded-full">
//                 <ArrowForwardRoundedIcon />
//               </button>
//               </div>
//               <h1 className="text-blue-800 text-base font-semibold mt-2 ">
//                   {item.step}
//                 </h1>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

import React from 'react';
import CommonBreadcrumb from '../common components/CommonBreadcrumb';
import { stepsArr } from '@/utils/Home';
import ChatIcon from '@mui/icons-material/Chat';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import HandshakeIcon from '@mui/icons-material/Handshake';
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import { shapebg } from '@/assets/Home';

const data = {
  cont1: "HOW SOLUTION WORKS",
  cont2: "Let’s get started in 3 easy",
  cont3: "steps",
};

export default function Steps() {
  return (
    <section className="relative min-h-screen p-6 overflow-hidden">
      <img
        src={shapebg.src}
        alt="Background"
        className="absolute top-0 left-0 w-full"
      />
      <div className="absolute w-full justify-center items-center text-blue-600">
        <CommonBreadcrumb data={data} />
        <div className="flex flex-wrap justify-center p-8 md:p-16 lg:p-20 mt-4">
          {stepsArr.map((item, index) => (
            <div
              key={index}
              className="flex flex-col justify-center items-center w-full lg:w-1/3 p-4 mt-4"
            >
              <div className="flex justify-center items-center mb-4">
                {index === 0 && (
                  <ChatIcon className="text-blue-800 text-5xl sm:text-6xl lg:text-7xl" />
                )}
                {index === 1 && (
                  <CalendarMonthIcon className="text-blue-800 text-5xl sm:text-6xl lg:text-7xl" />
                )}
                {index === 2 && (
                  <HandshakeIcon className="text-blue-800 text-5xl sm:text-6xl lg:text-7xl" />
                )}
              </div>
              <div className="text-center">
                <h1 className="text-blue-600 text-2xl sm:text-2xl lg:text-3xl font-bold mt-2">
                  {item.title}
                </h1>
                <p className="text-xl sm:text-2xl font-serif leading-loose mt-2">
                  {item.description}
                </p>
                <div className="flex justify-center py-5">
                  <button className="hover:bg-green-600 bg-[#001328] text-white py-2 px-4 lg:px-5 rounded-full">
                    <ArrowForwardRoundedIcon />
                  </button>
                </div>
                <h1 className="text-blue-800 text-sm sm:text-base lg:text-lg font-semibold mt-2">
                  {item.step}
                </h1>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
