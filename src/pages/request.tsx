import React from 'react'
import { inb1 } from '@/assets/OurSolution'
import Mainlayout from '@/layout/Mainlayout'
import CommonSlider from '@/components/common components/CommonSlider'
import Request from '@/components/common components/Request'

const data={
    img:inb1,
    cont1:"HOME - CONNECT WITH US",
   cont2:"Connect With Us",

  
 }

export default function request() {
  return (
    <Mainlayout>
    <CommonSlider data={data}/>
   <Request/>
  </Mainlayout>
  )
}
