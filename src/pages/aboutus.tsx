import React from 'react'
import { inb1 } from '@/assets/OurSolution'
import CommonSlider from '@/components/common components/CommonSlider'
import Mainlayout from '@/layout/Mainlayout'
import Accountant from '@/components/About/Aboutone.tsx/Accountant'
import Videosection from '@/components/About/Aboutone.tsx/Videosection'
import Success from '@/components/About/Aboutone.tsx/Success'
import Employe from '@/components/About/Aboutone.tsx/Employe'
import Employeedirectory from '@/components/About/Aboutone.tsx/Employeedirectory'

const data={
    img:inb1,
    cont1:"Home - About Us",
   cont2:"About Us",

  
 }
export default function aboutus() {
  return (
    <Mainlayout>
         <CommonSlider data={data}/>
         <Accountant/>
         <Employeedirectory/>
         <Videosection/>
         <Employe/>
         <Success/>
    </Mainlayout>
  )
}
