import React from 'react'
import { inb1 } from '@/assets/OurSolution'
import CommonSlider from '@/components/common components/CommonSlider'
import Mainlayout from '@/layout/Mainlayout'
import SolutionByIndustry from '@/components/We Work/SolutionBy/Solutionbyindustry'


const data={
    img:inb1,
    cont1:"Home  Solution Industry",
   cont2:"Solution by Industry",
  
  
 }

export default function solutionby() {
  return (
    <Mainlayout>
     <CommonSlider data={data} />
     <SolutionByIndustry/> 
    </Mainlayout>
  )
}
