import { employee } from "@/assets/About";
import CommonBreadcrumb from "@/components/common components/CommonBreadcrumb";
import React from "react";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { shapebg } from "@/assets/Home";

const data = {
  cont1: "Employee Onboarding",
  cont2: "See how our flexible solution",
  cont3: "can work for you",
};

const items = [
  { title: "Easy Onboarding" },
  { title: "Employee Login Control from Admin Panel" },
  { title: "Easy Disabling of Logins" },
  { title: "User-friendly Dashboard" },
];

export default function Employe() {
  return (
    <section className="py-10">
    <div className="relative w-full flex flex-col md:flex-row items-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={shapebg.src}
          alt="Background"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="relative w-full md:w-1/2 p-4 md:p-10 z-10">
        <img
          src={employee.src}
          alt="Employee"
          className="rounded-lg w-full h-96 md:h-full object-cover"
        />
      </div>

      <div className="relative w-full md:w-1/2 p-4 md:p-10 z-10">
        <CommonBreadcrumb data={data} />
        <p className="text-gray-700 mt-2 text-xl md:text-xl leading-loose">
          You can onboard your employees directly from the HR dashboard.
          Regardless of your workforce size, you can import, add, and auto-sync
          employee details in seconds. You can accelerate employee onboarding
          with pre-made salary templates, making the process more efficient and
          seamless.
        </p>
        <div className="mt-2 grid grid-cols-1 gap-2 sm:gap-4 p-3 sm:p-5">
          {items.map(({ title }) => (
            <div key={title} className="flex items-center">
              <CheckCircleIcon className="fill-green-600 mr-2 sm:mr-3" />
              <span>{title}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
    </section>
  );
}
