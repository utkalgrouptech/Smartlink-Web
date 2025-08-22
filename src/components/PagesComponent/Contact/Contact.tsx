import React from 'react';
import CommonBreadcrumb from '@/components/common components/CommonBreadcrumb';
import MapIcon from "@mui/icons-material/Map";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";

const data = {
  cont1: "CONTACT WITH US",
  cont2: "Let’s meet with our expert",
  cont3: "",
  cont4: ""
};

export default function Contact() {
  return (
    <section className="flex flex-col items-center justify-center h-auto p-6 py-12">
      {/* Breadcrumb */}
      <CommonBreadcrumb data={data} />
      
      <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 w-full max-w-screen-xl mx-auto mb-10">
        {/* Left side: Contact Info Card */}
        <div className="bg-white rounded-lg shadow-lg w-full lg:w-1/3 p-8 flex flex-col items-start gap-6">
          <div className="flex items-start mb-4">
            <MapIcon className="text-red-500 mr-4 text-3xl" />
            <div className="text-lg font-serif">
              <p>Arya Surya Enclave, Plot No- K5/475, Khata No 95/937, Fourth Floor, Mouza-Subudhi Pur, Kalinga Vihar, Patrapada, Bhuabneswar, Dist- Khurda, Odisha, India-751019.</p>
            </div>
          </div>

          <div className="flex items-center mb-4">
            <PhoneIcon className="text-red-500 mr-4 text-4xl" />
            <div className="text-lg font-serif">
              <p>Mobile: 9583333030</p>
              <p>Email: info@utkalsmart.com</p>
            </div>
          </div>

          <div className="flex items-start mb-4">
            <EmailIcon className="text-red-500 mr-4 text-3xl" />
            <div className="text-lg font-serif">
              <p>info@utkalsmart.com</p>
            </div>
          </div>
        </div>

        {/* Right side: Contact Form */}
        <div className="bg-white rounded-lg shadow-lg w-full lg:w-2/3 p-8 flex flex-col items-center gap-6">
          {/* <h2 className="text-2xl font-bold text-gray-800 mb-6">Contact Form</h2> */}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
            <input
              type="text"
              id="name"
              name="name"
              className="mt-1 block w-full h-12 px-4 py-2 border bg-white border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 sm:text-sm"
              placeholder="Your name"
            />
            <input
              type="email"
              id="EmailAddress"
              name="EmailAddress"
              className="mt-1 block w-full h-12 px-4 py-2 border bg-white border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 sm:text-sm"
              placeholder="Email Address"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full mt-6">
            <input
              type="tel"
              id="phoneNumber"
              name="phoneNumber"
              className="mt-1 block w-full h-12 px-4 py-2 border bg-white border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 sm:text-sm"
              placeholder="Phone number"
            />
            <input
              type="text"
              id="address"
              name="address"
              className="mt-1 block w-full h-12 px-4 py-2 border bg-white border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 sm:text-sm"
              placeholder="Address"
            />
          </div>

          <textarea
            rows={5}
            id="message"
            name="message"
            placeholder="Comment or Question"
            className="mt-6 block w-full px-4 py-2 border bg-white border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 sm:text-sm"
          ></textarea>

          <div className="flex justify-center mt-8 w-full">
            <button className="bg-red-500 hover:bg-blue-950 px-6 py-3 text-lg font-semibold text-white rounded-full transform transition-transform duration-500 hover:scale-105">
              Request a Free Demo
            </button>
          </div>
        </div>
      </div>
      <div className="w-full ">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d412.66028536560367!2d85.75513660966763!3d20.244715835556402!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a19a9f84571a633%3A0x600f47c59a3bcf8!2sUtkal%20Group%20of%20Companies!5e1!3m2!1sen!2sin!4v1743144349889!5m2!1sen!2sin"
          width="100%"
          height="450"
          loading="lazy"
          className="rounded-lg border"
        ></iframe>
      </div>
    </section>
  );
}
