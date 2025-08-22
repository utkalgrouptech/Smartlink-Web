import React from "react";
import { shapebg } from "@/assets/Home";
import CommonBreadcrumb from "@/components/common components/CommonBreadcrumb";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { payslip, ph1, ph2, ph3 } from "@/assets/OurSolution";
import Image from "next/image";

const data = {
  cont1: "Employee Payslip",
  cont2: "Automated Payslip Generation",
  cont3: " Dashboard",
};

const items = [
  { title: "Payslips are generated automatically after each pay run." },
  { title: "Available for download in the employee dashboard." },
  {
    title: "Offers convenience, transparency, and accurate earnings tracking.",
  },
  { title: "Saves time and enhances the payroll experience for employees." },
];

export default function EmployeePayslip() {
  return (
    <section className="">
    <div className="relative w-full flex justify-between flex-col md:flex-row items-center overflow-hidden">
    <div className="flex justify-center items-center md:pl-8">
            <div className="relative w-full max-w-md">
              <Image
                src={payslip.src}
                alt="Laptop mockup"
                width={800}
                height={600}
                className="shadow-2xl rounded-2xl transition-transform duration-300 ease-in-out transform hover:scale-105"
              />
              <Image
                src={ph1.src}
                alt="Mobile mockup"
                width={150}
                height={300}
                className="absolute right-0 bottom-0 transform translate-x-12 translate-y-12 shadow-2xl rounded-2xl transition-transform duration-300 ease-in-out hover:scale-105"
              />
            </div>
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
