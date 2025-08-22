
// import React from 'react';
// import { useRouter } from "next/router";
// import { solutioniconArr } from '@/utils/Home';
// import Link from 'next/link';

// export default function Scheduleexchange() {
//   const router = useRouter();
//   const currentPath = router.pathname;

//   return (
//     <section className="p-4">
//       <div className=" flex flex-col sm:flex-row flex-wrap gap-4 sm:gap-6 md:gap-8 justify-center items-center">
//         {solutioniconArr.map((item, index) => {
//           const IconComponent = item.icon;

//           return (
//             <button
//               key={index}
//               className={`flex flex-col items-center w-full sm:w-auto ${
//                 currentPath === item.path ? "bg-blue-950" : ""
//               }`}
//               onClick={() => {
//                 router.push(`${item.path}`);
//               }}
//             >
//               <div className="flex items-center md:justify-center sm:justify- mb-2">
//                 <IconComponent className="text-blue-900 text-4xl sm:text-5xl md:text-6xl lg:text-7xl" />
//               </div>
//               <Link
//                 href={item.path}
//                 className="text-sm sm:text-base md:text-lg lg:text-xl text-center whitespace-nowrap px-2 py-1 sm:px-4 sm:py-2 border-b-2 border-transparent hover:border-red-600"
//               >
//                 {item.title}
//               </Link>
//             </button>
//           );
//         })}
//       </div>
//     </section>
//   );
// }
