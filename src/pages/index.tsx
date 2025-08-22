import Image from "next/image";
import { Inter } from "next/font/google";
import Mainlayout from "@/layout/Mainlayout";
import Payroll from "@/components/Home/Payroll";
import Solution from "@/components/Home/Solution";
import Steps from "@/components/Home/Steps";
// import Experience from "@/components/Home/Experience";
import Onlineapp from "@/components/Home/Onlineapp";
import Find from "@/components/Home/Find";
import Article from "@/components/Home/Article";
import Breadcrumb from "@/components/Home/Breadcrumb";
import Reimbursement from "@/components/Home/Reimbursement";


const inter = Inter({ subsets: ["latin"] });

export default function Home() {
  return (
    <Mainlayout>
      <Breadcrumb />
      <Payroll />
      <Solution />
      <Steps />
      {/* <Experience/> */}
      <Onlineapp />
      <Article/>
      <Reimbursement/>
      {/* <Find/> */}
   
    </Mainlayout>
  );
}
