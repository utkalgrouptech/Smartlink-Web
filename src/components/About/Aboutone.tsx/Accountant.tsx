import React from "react";
import { shapebg } from "@/assets/Home";
import CommonBreadcrumb from "@/components/common components/CommonBreadcrumb";
import { hs1 } from "@/assets/About";
import Link from "next/link";

const data = {
  cont1: "SMARTLINK PAYROLL MANAGEMENT",
  cont2: "One place for Employee data,",
  cont3: "workforce analytics & Innovative Payroll management",
  cont4: "",
};

export default function Accountant() {
  return (
    <section className="relative h-full p-4 md:p-6">
      <img
        src={shapebg.src}
        alt="Background"
        className="absolute top-0 left-0 w-full h-full object-cover"
      />
      <div className="relative flex items-center justify-center w-full h-full p-4 md:p-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-start w-full">
          <div className="flex flex-col items-center text-gray-600 space-y-4 md:space-y-6 py-8 md:py-12">
            <CommonBreadcrumb data={data} />
            <div className="flex justify-center p-4 md:p-4">
              <p className="text-xl md:text-xl leading-relaxed text-center">
                Utkal Smart is a comprehensive and user-friendly payroll
                software solution that caters to the needs of businesses of all
                sizes. Our software is designed to provide an end-to-end
                solution that streamlines payroll processing, from onboarding to
                salary calculation to employee payouts.
              </p>
            </div>
            <Link href="/contact">
            <button className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 md:py-3 px-4 md:px-6 rounded-full">
             Request A Demo
            </button>
            </Link>
          </div>
          <div className="flex flex-col items-center md:items-start md:grid md:grid-cols-1 gap-4 rounded-lg">
            <img
              src={hs1.src}
              alt="Service Image"
              className="w-full h-64 md:h-80 object-cover"
            />
            <div className="border p-4 bg-blue-100 rounded-md">
              <h1 className="text-lg md:text-xl font-bold text-black">
                See how SMARTLINK makes managing
                <br className="hidden md:block" />
                client payroll and HR even easier
              </h1>
              <p className="text-sm md:text-xl font-serif text-gray-600 mt-2">
                We’ve introduced SMARTLINK, a single dashboard for
                <br className="hidden md:block" />
                managing all your clients’ payroll and HR information.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
