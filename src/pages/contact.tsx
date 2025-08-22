import React from 'react'
import { inb1 } from '@/assets/OurSolution'
import Mainlayout from '@/layout/Mainlayout'
import CommonSlider from '@/components/common components/CommonSlider'
// import Card from '@/components/PagesComponent/Contact/Card'
import Contact from '@/components/PagesComponent/Contact/Contact'

const data={
    img:inb1,
    cont1:"HOME - CONTACT",
   cont2:"Contact",

  
 }
export default function contact() {
  return (
    <Mainlayout>
      <CommonSlider data={data}/>
      <Contact />
      {/* <Card/> */}
    </Mainlayout>
  )
}
