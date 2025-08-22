import CommonBreadcrumb from "@/components/common components/CommonBreadcrumb";
import React from "react";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { v1 } from "@/assets/Home";
import Image from "next/image";
import { time } from "@/assets/Team";
import { p, team7 } from "@/assets/OurSolution";

const data = {
  cont1: "SMARTLINK TIME MANAGEMENT",
  cont2: "Making the right decisions is easy",
  cont3: " when you can see the big picture",
};

const items = [
  { title: "Additional punch options" },
  { title: "Visual scheduling" },
  { title: "Employee dashboard" },
  { title: "Geolocation and geofencing" },
];

export default function Benefits() {
  return (
    <section className="relative p-6 sm:p-8 lg:p-20 bg-white">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Section */}
          <div className="text-gray-600 space-y-6">
            <div className="text-left">
              <CommonBreadcrumb data={data} />
            </div>
            <p className="text-lg md:text-xl leading-relaxed text-left">
              Smartlink Time comes with all the benefits of Payroll Time
              Essentials, keeping a wary eye on employees who might bend the rules. 
              Gain back that time – and your sanity – plus advanced capabilities to
              help create even more efficiencies, including:
            </p>
            <div className="mt-4 space-y-4">
              {items.map(({ title }) => (
                <div
                  key={title}
                  className="flex items-center text-left text-lg md:text-xl leading-relaxed"
                >
                  <CheckCircleIcon className="fill-green-600 mr-3" />
                  <span>{title}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Image Section */}
          <div className="relative w-full max-w-lg lg:max-w-md mx-auto lg:pl-8">
            <div className="relative w-full">
              <Image
                src={time.src}
                alt="Laptop mockup"
                width={600}
                height={400}
                className="shadow-2xl rounded-2xl transition-transform duration-300 ease-in-out transform hover:scale-105"
              />
              <Image
                src={p.src}
                alt="Mobile mockup"
                width={150}
                height={300}
                className="absolute right-0 bottom-0 transform translate-x-12 translate-y-12 shadow-2xl rounded-2xl transition-transform duration-300 ease-in-out hover:scale-105"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
