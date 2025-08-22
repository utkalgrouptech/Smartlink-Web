import React from "react";
import { shapebg } from "@/assets/Home";
import CommonBreadcrumb from "@/components/common components/CommonBreadcrumb";
import { payrollcalculation } from "@/assets/OurSolution";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

const data = {
  cont1: "Payroll Calculation",
  cont2: " Payroll calculation system",
  cont3: " Hassle-free",
};

const items = [
  {
    title:
      "Automated salary calculations, including earnings, deductions, and bonuses.",
  },
  { title: "Reduces errors and saves time." },
  {
    title:
      "Simplifies salary processing, allowing focus on core business tasks.",
  },
];

export default function Payrollcalculation() {
  return (
    <section className="relative h-screen p-6 ">
      <img
        src={shapebg.src}
        alt="Background"
        className="absolute top-0 left-0 w-full "
      />
      <div className="relative flex items-center justify-center w-full h-full p-6 sm:p-10 lg:p-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 items-start py-12">
          <div className="text-gray-600 space-y-1 ">
            <div className="text-left">
              <CommonBreadcrumb data={data} />
            </div>
            <p className="text-base  leading-relaxed text-left p-3 sm:p-5">
              Our payroll calculation system is designed to make salary
              processing simple and hassle-free. It factors in all earnings,
              salary revisions, deductions, and bonuses that you{`'`}ve defined
              for your employees and calculates their salaries automatically.
            </p>
            <div className="mt-1 grid grid-cols-1  gap-2 sm:gap-2 p-3 sm:p-5">
              {items.map(({ title }) => (
                <div key={title} className="flex items-center">
                  <CheckCircleIcon className="fill-green-600 mr-2 sm:mr-3" />
                  <span>{title}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="flex justify-center items-center rounded-lg py-20">
            <img
              src={payrollcalculation.src}
              alt="Service Image"
              className="w-full h-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
