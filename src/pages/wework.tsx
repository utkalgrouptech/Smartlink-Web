import React from 'react'
import { inb1 } from '@/assets/OurSolution'
import Mainlayout from '@/layout/Mainlayout'
import CommonSlider from '@/components/common components/CommonSlider'
import Work from '@/components/We Work/Work'
import World from '@/components/We Work/World'
import Payrollcalculation from '@/components/We Work/Payrollcalculation'

const data={
    img:inb1,
    cont1:"HOME - How works",
   cont2:"How Solution Works",

  
 }
export default function wework() {
  return (
    <Mainlayout>
        <CommonSlider data={data}/>
        <Work/>
        <Payrollcalculation/>
      <World/>
      
    </Mainlayout>
  )
}
