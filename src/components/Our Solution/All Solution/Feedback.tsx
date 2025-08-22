
import React from "react";
import Image from 'next/image';
import { Logo, ph1, ph2, ph3, team, team7, team8 } from "@/assets/OurSolution";


export default function Feedback() {
  return (
    <div className="bg-gradient-to-r from-blue-50 to-white min-h-screen flex items-center justify-center py-16 px-4">
    <div className="bg-white rounded-3xl shadow-2xl p-12 w-full max-w-6xl relative overflow-hidden">
      {/* Decorative Shapes */}
      <div className="absolute top-0 left-0 w-40 h-40 bg-blue-700 rounded-full opacity-50 transform -translate-y-16 -translate-x-16" />
      <div className="absolute bottom-0 right-0 w-40 h-40 bg-blue-700 rounded-full opacity-50 transform translate-y-16 translate-x-16" />

      {/* Header */}
      <header className="flex items-center justify-between mb-12">
        <img src={Logo.src} alt="Logo" className="w-auto h-24" />
        <div className="flex space-x-2">
          {[...Array(3)].map((_, index) => (
            <div key={index} className="w-6 h-1 bg-gray-300 rounded-full" />
          ))}
        </div>
      </header>

      {/* Content */}
      <div className="space-y-20">
        {/* Section 1 */}
        <div className="flex flex-col lg:flex-row-reverse items-center justify-between gap-10 w-full">
          <div className="flex justify-center items-center lg:w-1/2">
            <div className="relative w-full max-w-md">
              <Image
                src={team.src}
                alt="Laptop mockup"
                width={600}
                height={400}
                className="shadow-2xl rounded-2xl transition-transform duration-300 ease-in-out transform hover:scale-105"
              />
              <Image
                src={ph3.src}
                alt="Mobile mockup"
                width={150}
                height={300}
                className="absolute right-0 bottom-0 transform translate-x-12 translate-y-12 shadow-2xl rounded-2xl transition-transform duration-300 ease-in-out hover:scale-105"
              />
            </div>
          </div>

          <div className="lg:w-1/2 space-y-8">
            <section>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Core HR</h2>
              <ul className="text-3xl font-bold list-disc list-inside text-gray-600 space-y-2">
                <li>Employee Management</li>
                <li>Time & Attendance</li>
                <li>Leave Management</li>
                <li>Shift Management</li>
                <li>Document Management</li>
                <li>Policy Management</li>
                <li>Roles & Permission</li>
              </ul>
            </section>
          </div>
        </div>

        {/* Section 2 */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10 w-full">
          <div className="flex justify-center items-center lg:w-1/2">
            <div className="relative w-full max-w-md">
              <Image
                src={team7.src}
                alt="Laptop mockup"
                width={600}
                height={400}
                className="shadow-2xl rounded-2xl transition-transform duration-300 ease-in-out transform hover:scale-105"
              />
              <Image
                src={ph2.src}
                alt="Mobile mockup"
                width={150}
                height={300}
                className="absolute right-0 bottom-0 transform translate-x-12 translate-y-12 shadow-2xl rounded-2xl transition-transform duration-300 ease-in-out hover:scale-105"
              />
            </div>
          </div>

          <div className="lg:w-1/2 space-y-8">
            <section>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Employee Self Service (ESS)</h2>
              <ul className="text-3xl font-bold list-disc list-inside text-gray-600 space-y-2">
                <li>Dashboards & Reports</li>
                <li>Mobile App (Android)</li>
                <li>Team Management [On Demand]</li>
                <li>Task Management [On demand]</li>
                <li>Self-Attendance</li>
                <li>Geo-Tagged Attendance</li>
              </ul>
            </section>
          </div>
        </div>

        {/* Section 3 */}
        <div className="flex flex-col lg:flex-row-reverse items-center justify-between gap-10 w-full">
          <div className="flex justify-center items-center lg:w-1/2">
            <div className="relative w-full max-w-md">
              <Image
                src={team8.src}
                alt="Laptop mockup"
                width={600}
                height={400}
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

          <div className="lg:w-1/2 space-y-8">
            <section>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Payroll</h2>
              <ul className="text-3xl font-bold list-disc list-inside text-gray-600 space-y-2">
                <li>Payroll Automation</li>
                <li>Statutory Compliance</li>
                <li>Overtime & Incentives</li>
                <li>Payroll for Multiple Entities</li>
              </ul>
            </section>
          </div>
        </div>
      </div>
    </div>
  </div>
);
};

