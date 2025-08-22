import { inb1 } from '@/assets/OurSolution'
import Employe from '@/components/About/Aboutone.tsx/Employe'
import CommonSlider from '@/components/common components/CommonSlider'
import Allinone from '@/components/Our Solution/All Solution/Allinone'
import Cardsection from '@/components/Our Solution/All Solution/Cardsection'
import Feedback from '@/components/Our Solution/All Solution/Feedback'
import Payroll from '@/components/Our Solution/All Solution/Payroll'
import Mainlayout from '@/layout/Mainlayout'
import React from 'react'


const data={
    img:inb1,
    cont1:"Home - Solution",
   cont2:"All Solutions",

  
 }

export default function allsolution() {
  return (
    <Mainlayout>
        <CommonSlider data={data}/>
      {/* <Payroll/> */}
      <Allinone/>
      <Cardsection/>
      <Employe/>
      <Feedback/>
    </Mainlayout>
  )
}
