import React from 'react'
import { inb1 } from '@/assets/OurSolution'
import CommonSlider from '@/components/common components/CommonSlider'
import Mainlayout from '@/layout/Mainlayout'
import Team from '@/components/Team/Team'

const data={
    img:inb1,
    cont1:"Home - Our Team",
   cont2:"Our Team",

  
 }
export default function team() {
  return (
    <Mainlayout>
      <CommonSlider data={data}/>
      <Team/>
    </Mainlayout>
  )
}
