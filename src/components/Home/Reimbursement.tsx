import React from "react";
import { reimbursement, shapebg } from "@/assets/Home";
import CommonBreadcrumb from "@/components/common components/CommonBreadcrumb";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

const data = {
  cont1: "Reimbursement",
  cont2: "Reimbursement Management System",
  cont3: "Effortless",
};

const items = [
  { title: "Employees can easily request reimbursements from their login." },
  { title: "Supports document submission for verification." },
  { title: "Customizable reimbursement categories." },
  { title: "Admin can set up approval workflows for efficiency." },
  {
    title:
      "Enhances transparency, reduces errors, and ensures prompt reimbursements, boosting employee satisfaction and motivation.",
  },
];

export default function Reimbursement() {
  return (
    <section className="relative min-h-screen p-6 sm:p-12 lg:p-20">
      <img
        src={shapebg.src}
        alt="Background"
        className="absolute top-0 left-0 w-full h-full object-cover"
      />
      <div className="relative flex items-center justify-center w-full h-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Text Section */}
          <div className="text-gray-600 space-y-4 p-3 sm:p-5">
            <div className="text-left">
              <CommonBreadcrumb data={data} />
            </div>
            <p className="text-sm sm:text-base leading-relaxed text-left">
              Our software offers a hassle-free reimbursement management system
              that allows employees to apply for reimbursement easily from their
              login module.
            </p>
            <div className="mt-1 grid grid-cols-1 gap-2 sm:gap-4">
              {items.map(({ title }) => (
                <div key={title} className="flex items-center">
                  <CheckCircleIcon className="text-green-600 mr-2 sm:mr-3" />
                  <span className="text-sm sm:text-base">{title}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Image Section */}
          <div className="flex justify-center items-center rounded-lg py-12 lg:py-24">
            <img
              src={reimbursement.src}
              alt="Service Image"
              className="w-full max-w-xs sm:max-w-md lg:max-w-full object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
