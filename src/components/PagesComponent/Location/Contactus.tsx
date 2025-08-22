// import React from "react";
// import MapIcon from "@mui/icons-material/Map";
// import EmailIcon from "@mui/icons-material/Email";
// import PhoneIcon from "@mui/icons-material/Phone";
// import { contactArr } from "@/utils/Home";
// import CommonBreadcrumb from "@/components/common components/CommonBreadcrumb";

// const data = {
//   cont1: "CONTACT US TODAY",
//   cont2: "Payonline sales offices",
//   cont3: "near you",
//   cont4: ""
// };

// export default function Contactus() {
//   return (
//     <section className="bg-blue-50 py-8 px-4 sm:px-10 md:px-20">
//       <CommonBreadcrumb data={data} />
//       <div className="bg-blue-50 min-h-screen">
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-4 sm:p-8 md:p-10">
//           {contactArr.map((office, index) => (
//             <div
//               key={index}
//               className="border rounded-lg p-6 sm:p-8 bg-white flex flex-col gap-4"
//             >
//               <h2 className="text-lg sm:text-xl font-bold mb-4">
//                 Payonline {office.country}
//               </h2>
//               <div className="flex items-center">
//                 <MapIcon className="text-red-500 mr-2" />
//                 <p className="text-sm sm:text-base">{office.address}</p>
//               </div>
//               <div className="flex items-center">
//                 <EmailIcon className="text-red-500 mr-2" />
//                 <p className="text-sm sm:text-base">{office.email}</p>
//               </div>
//               <div className="flex items-center">
//                 <PhoneIcon className="text-red-500 mr-2" />
//                 <p className="text-sm sm:text-base">{office.phone}</p>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }
