import { inb1 } from '@/assets/OurSolution';
import React from 'react'


type Prop = {
    data: {
        img: {
            src: string;
        };
        cont1: string;
        cont2: string;
     
    };
};

export default function CommonSlider({ data }: Prop) {
  return (
    <section className="w-full h-full flex flex-col justify-center items-center relative">
    {/* Background Image */}
    <div
      className="absolute inset-0 w-full h-full "
      style={{
        backgroundImage: `url(${inb1.src})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        opacity: 0.7,
      }}
    />
  
      
  <div className="relative w-full py-20 justify-center bg-blue-950 opacity-90 flex flex-row items-center">
          <div className="flex flex-col justify-center items-center ">
            <div className="text-white flex gap-3 flex-col text-center">
              <h1 className='place-items-center'>{data.cont1}</h1>
              <h1 className='text-5xl'>{data.cont2}</h1>
          
              </div>
              </div>
             
      </div>
      </section>
    
        
    );
}


