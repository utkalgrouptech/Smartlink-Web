// import React from "react";
// import { logo } from "@/assets/Home/index";
// import XIcon from '@mui/icons-material/X';
// import PinterestIcon from "@mui/icons-material/Pinterest";
// import FacebookIcon from "@mui/icons-material/Facebook";
// import YouTubeIcon from "@mui/icons-material/YouTube";
// import { footerArr1, footerArr2 } from "../utils/Home/index";
// import Link from "next/link";
// import { useState } from 'react';

// export default function Footer({setOpen, open}:any) {
  
//   const [showSidebar, setShowSidebar] = useState(false);


//   return (
//     <section className="bg-gray-900 w-full px-4 py-4">
//       <div className="container py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 items-start justify-between">
//         {/* Column 1 */}
//         <div className="flex justify-center lg:justify-center py-20">
//           <Link href={"/"}>
//             <picture>
//               <img src={logo.src} className="h-30 w-36" alt="Logo" />
//             </picture>
//           </Link>
//         </div>

//         {/* Column 2 */}
//         <div className="text-white flex flex-col items-center lg:items-start">
//           <p className="text-2xl mb-3 ">Services</p>
//           <div className="flex flex-col space-y-5 text-lg">
//             {footerArr1.map((item) => (
//               <Link key={item.id} href={item.path}>
//                 <p className="text-white hover:text-[#ee3234]">{item.title}</p>
//               </Link>
//             ))}
//           </div>
//         </div>

//         {/* Column 3 */}
//         <div className="text-white flex flex-col items-center lg:items-start ">
//           <p className="text-2xl mb-3">Explore</p>
//           <div className="flex flex-col space-y-5 text-lg">
//             {footerArr2.map((item) => (
//               <Link key={item.id} href={item.path}>
//                 <p className="text-white hover:text-[#ee3234]">{item.title}</p>
//               </Link>
//             ))}
//           </div>
//         </div>

//         {/* Column 4 */}
//         <div className="flex flex-row justify-center lg:justify-center py-20 mr-7">
//           <div className="flex flex-col md:flex-row gap-3 mb-4 lg:mb-0 mr-10">
//           <button onClickCapture={()=>{setOpen(!open)}}
//               type="submit"
//               className="bg-[#ee3234] hover:bg-white text-black py-3 px-7 font-bold rounded-full"
//             >
//               REQUEST A MEETING
//             </button>
//           </div>
//           <div className="flex flex-col mt-3">
//             <ul className="flex flex-row gap-3">
//               <li>
//                 <FacebookIcon className="text-white" />
//               </li>
//               <li>
//                 < XIcon className="text-white" />
//               </li>
//               <li>
//                 <YouTubeIcon className="text-white" />
//               </li>
//               <li>
//                 <PinterestIcon className="text-white" />
//               </li>
//             </ul>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }
import React from "react";
import { logo } from "@/assets/Home/index";
import PinterestIcon from "@mui/icons-material/Pinterest";
import FacebookIcon from "@mui/icons-material/Facebook";
import YouTubeIcon from "@mui/icons-material/YouTube";
import { footerArr1, footerArr2 } from "../utils/Home/index";
import Link from "next/link";
import { useRouter } from "next/router";

export default function Footer() {
  const router = useRouter();

  const handleRequestMeetingClick = () => {
    router.push("/contact");
  };

  return (
    <section className="bg-gray-900 w-full px-6 py-8 md:py-12">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 items-start">
        {/* Logo Section */}
        <div className="flex justify-center md:justify-start">
          <Link href="/">
            <picture>
              <img
                src={logo.src}
                className="h-34 w-46 object-contain"
                alt="Logo"
              />
            </picture>
          </Link>
        </div>

        {/* Services Section */}
        <div className="text-white text-center md:text-left">
          <p className="text-2xl mb-4 font-semibold">Services</p>
          <div className="flex flex-col space-y-3 text-lg">
            {footerArr1.map((item) => (
              <Link key={item.id} href={item.path}>
                <p className="text-gray-300 hover:text-[#ee3234] transition-colors">
                  {item.title}
                </p>
              </Link>
            ))}
          </div>
        </div>

        {/* Explore Section */}
        <div className="text-white text-center md:text-left">
          <p className="text-2xl mb-4 font-semibold">Explore</p>
          <div className="flex flex-col space-y-3 text-lg">
            {footerArr2.map((item) => (
              <Link key={item.id} href={item.path}>
                <p className="text-gray-300 hover:text-[#ee3234] transition-colors">
                  {item.title}
                </p>
              </Link>
            ))}
          </div>
        </div>

        {/* Call-to-Action and Social Icons Section */}
        <div className="flex flex-col items-center md:items-end space-y-6">
          <button
            type="button"
            onClick={handleRequestMeetingClick}
            className="bg-[#ee3234] hover:bg-white text-white hover:text-black py-3 px-6 font-bold rounded-full transition-colors"
          >
            REQUEST A MEETING
          </button>

          <div className="flex space-x-6">
            <FacebookIcon className="text-white hover:text-[#ee3234] transition-colors cursor-pointer" />
            <YouTubeIcon className="text-white hover:text-[#ee3234] transition-colors cursor-pointer" />
            <PinterestIcon className="text-white hover:text-[#ee3234] transition-colors cursor-pointer" />
          </div>
        </div>
      </div>

      {/* Bottom Section for Mobile */}
      <div className="mt-8 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} Your Company. All rights reserved.
      </div>
    </section>
  );
}
