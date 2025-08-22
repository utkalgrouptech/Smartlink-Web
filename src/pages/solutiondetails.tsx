import React from 'react'
import { inb1 } from '@/assets/OurSolution'
import CommonSlider from '@/components/common components/CommonSlider'
import Mainlayout from '@/layout/Mainlayout'
import Benefits from '@/components/Our Solution/Solution Details/Benefits'
import Software from '@/components/Our Solution/Solution Details/Software'
// import Scheduleexchange from '@/components/Our Solution/Solution Details/Scheduleexchange'
import Allschedule from '@/components/Our Solution/Solution Details/Allschedule'
import EmployeePayslip from '@/components/Our Solution/Solution Details/EmployeePayslip'

const data={
    img:inb1,
    cont1:"Home - Solution Details",
   cont2:"HR & PAYROLL",
  
  
 }

export default function solutiondetails() {
  return (
    <Mainlayout>
       <CommonSlider data={data}/>
       <Benefits/>
       <EmployeePayslip/>
       {/* <Software/> */}
       {/* <Scheduleexchange/> */}
       <Allschedule/>
    </Mainlayout>
  )
}
