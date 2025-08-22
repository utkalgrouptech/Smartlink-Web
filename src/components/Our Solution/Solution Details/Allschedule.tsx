import React from "react";
import { shapebg } from "@/assets/Home";
import CommonBreadcrumb from "@/components/common components/CommonBreadcrumb";
import { mockup8, p, shift } from "@/assets/OurSolution";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { useRouter } from "next/router";
import { solutioniconArr } from "@/utils/Home";
import Link from "next/link";
import Image from "next/image";
import { time } from "@/assets/Team";

const data = {
  cont1: "SHIFT SCHEDULE",
  cont2: "Learn about our all schedules",
  cont3: "",
};

const items = [
  { title: "Use shift templates and schedule groups to create and edit schedules." },
  { title: "Set exception, rounding and deviation rules for your pay classes." },
  { title: "Implement a point system in line with company policies." },
  { title: "Employees can view their schedule, as well as approve it and move it to their online time sheet." },
];

export default function Allschedule() {
  const router = useRouter();
  const currentPath = router.pathname;

  return (
    <section className="relative h-full p-4 md:p-20 bg-white">
      {/* Section for Icons and Links */}
      <section className="p-4">
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          {solutioniconArr.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <button
                key={index}
                className={`flex flex-col items-center w-full sm:w-auto ${
                  currentPath === item.path ? "bg-blue-950 text-white" : "bg-white text-blue-950"
                } p-4 rounded-lg transition-all hover:shadow-xl`}
                onClick={() => router.push(item.path)}
              >
                <div className="flex items-center mb-2">
                  <IconComponent className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl" />
                </div>
                <Link
                  href={item.path}
                  className="text-sm sm:text-base md:text-lg lg:text-xl text-center px-2 py-1 sm:px-4 sm:py-2 border-b-2 border-transparent hover:border-red-600"
                >
                  {item.title}
                </Link>
              </button>
            );
          })}
        </div>
      </section>

      {/* Main Content Section */}
      <div className="relative py-10 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">

          {/* Image Section First */}
          <div className="flex justify-center items-center md:pl-8">
            <div className="relative w-full max-w-lg">
              <Image
                src={shift.src}
                alt="Laptop mockup"
                width={800}
                height={600}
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

          {/* Text Section Second */}
          <div className="text-gray-600 space-y-6 py-8 md:py-12">
            <div className="text-left">
              <CommonBreadcrumb data={data} />
            </div>
            <p className="text-sm md:text-base leading-relaxed text-left">
              Shift Schedule from Smartlink helps managers reduce overstaffing, avoid understaffing, control labor costs, and meet compliance demands. Its automated functionality provides for a seamless workflow with payroll and time and labor. Cloud-based convenience provides managers an instant, big-picture view on employee availability, and gives employees anytime access to their schedules.
            </p>
            <div className="mt-4 grid gap-2 md:gap-4">
              {items.map(({ title }) => (
                <div key={title} className="flex items-center">
                  <CheckCircleIcon className="fill-green-600 mr-2 md:mr-3" />
                  <span className="text-sm md:text-base">{title}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
