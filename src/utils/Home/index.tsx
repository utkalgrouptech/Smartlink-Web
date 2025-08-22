import { navArrType } from "@/types/index";
import CurrencyExchangeRoundedIcon from "@mui/icons-material/CurrencyExchangeRounded";
import AccessTimeRoundedIcon from "@mui/icons-material/AccessTimeRounded";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import ManageAccountsIcon from "@mui/icons-material/ManageAccounts";
import AccountBoxRoundedIcon from "@mui/icons-material/AccountBoxRounded";
import ChatIcon from "@mui/icons-material/Chat";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import HandshakeIcon from "@mui/icons-material/Handshake";
import FactoryIcon from "@mui/icons-material/Factory";
import PersonIcon from "@mui/icons-material/Person";
import ApartmentIcon from "@mui/icons-material/Apartment";
import PendingActionsRoundedIcon from "@mui/icons-material/PendingActionsRounded";
import AlarmRoundedIcon from "@mui/icons-material/AlarmRounded";
import WorkHistoryIcon from "@mui/icons-material/WorkHistory";
import EventNoteIcon from "@mui/icons-material/EventNote";
import FacebookIcon from "@mui/icons-material/Facebook";
import YouTubeIcon from "@mui/icons-material/YouTube";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import XIcon from '@mui/icons-material/X';
import { blog1, blog2, blog3, Slider1, Slider2, Slider3, sol1, sol2, sol3, sol4 } from "@/assets/Home";

import {
  team11,
  team12,
  team13,
  team14,
  testi21m,
  testi21t,
  testi22m,
  testi22t,
  testi23m,
  testi23t,
  testi24m,
  testi24t,
} from "@/assets/About";
import {
  sol31,
  sol32,
  sol33,
  sol34,
  sol35,
  sol36,
  sol37,
  sol38,
  sol39,
  testi11,
  testi12,
  testi13,
} from "@/assets/PagesComp";
import { blog4, blog5, blog6, news1, news2, news4 } from "@/assets/Resources";
import { service81, service810, service82, service83, service84, service85, service86, service87, service88, service89 } from "@/assets/We Work";
import { dev1, dev2, dev3, ittea2, ittea3, itteam, team, team1, team10, team2, team3, team4, team6, team9} from "@/assets/Team";

export const navArr: navArrType[] = [
  {
    id: 1,
    title: "Home",
    path: "/",
    
  },
  {
    id: 2,
    title: "Our Solution",
    path: "/allsolution",
    subMenu: [
      {
        id: 11,
        title: "All Solution",
        path: "/allsolution",
      },
      {
        id: 12,
        title: "Solution Details",
        path: "/solutiondetails",
      },
    ],
  },
  {
    id: 3,
    title: "About Us",
    path: "/aboutus",
    
  },
  {
    id: 3,
    title: "How we work",
    path: "/wework",
    subMenu: [
      {
        id: 11,
        title: "How solutions work",
        path: "/wework",
      },
      {
        id: 12,
        title: "Solution By",
        path: "/solutionby",
      },
    ],
  },
 
      {
        id: 4,
        title: "Blog",
        path: "/blog",
      },
      {
        id: 5,
        title: "Our Team",
        path: "/team",
      },



  {
    id: 6,
    title: "Contact Us",
    path: "/contact",
    // subMenu: [
    //   {
    //     id: 61,
    //     title: "Testimonials",
    //     path: "/testimonials",
    //   },
    //   {
    //     id: 62,
    //     title: "Locations",
    //     path: "/location",
    //   },
    //   {
    //     id: 61,
    //     title: "Contact",
    //     path: "/contact",
    //   },
    
    // ],
  },
  

];

export const footerArr1 = [
  {
    id: 1,
    title: "Payroll",
    path: "/#",
  },
  {
    id: 2,
    title: "HR Management",
    path: "/#",
  },
  {
    id: 3,
    title: "Talent Acquisition",
    path: "/#",
  },
  {
    id: 4,
    title: "Time and Labor Management",
    path: "/#",
  },
];

export const footerArr2 = [
  {
    id: 1,
    title: "Our Solution",
    path: "/allsolution",
  },
  {
    id: 2,
    title: "Contact Us",
    path: "/contact",
  },
  {
    id: 3,
    title: "About Us",
    path: "/aboutus",
  },
  {
    id: 3,
    title: "Our Team",
    path: "/team",
  },
];

export const payrollArr = [
  {
    id: 1,
    title: "Payroll",
    paragraph:
      "Payroll system ensures seamless and efficient management of employee compensation, including automated salary processing, tax deductions, and compliance tracking.",
    icon: CurrencyExchangeRoundedIcon,
  },
  {
    id: 2,
    title: "Time & Attendance",
    paragraph:
      "Time and attendance system offers accurate tracking of employee work hours, streamlining scheduling, leave management, and ensuring compliance with labor regulations.",
    icon: AccessTimeRoundedIcon,
  },
  {
    id: 3,
    title: "	Benefits",
    paragraph:
      " Benefits management system simplifies the administration of employee benefits, including health insurance, retirement plans, and wellness programs, ensuring streamlined access",
    icon: CheckCircleOutlineRoundedIcon,
  },
  {
    id: 4,
    title: "HR Management",
    paragraph:
      "HR management system centralizes employee data, streamlines recruitment, performance tracking, and facilitates efficient workforce management.",
    icon: ManageAccountsIcon,
  },
  {
    id: 5,
    title: "Hiring",
    paragraph:
      "Hiring system optimizes the recruitment process with efficient candidate sourcing, applicant tracking, and seamless onboarding.",
    icon: AccountBoxRoundedIcon,
  },
];
export const iconsArr = [
  {
    id: 1,
    title: "Payroll",
    path: "Payroll",
    icon: CurrencyExchangeRoundedIcon,
  },
  {
    id: 2,
    title: "Time and Attandance",
    path: "Time and Attandance",
    icon: AccessTimeRoundedIcon,
  },
  {
    id: 3,
    title: "Benefits",
    path: "Benefits",
    icon: CheckCircleOutlineRoundedIcon,
  },
  {
    id: 4,
    title: "HR Management",
    path: "HR Management",
    icon: ManageAccountsIcon,
  },
  {
    id: 5,
    title: "Hiring",
    path: "Hiring",
    icon: AccountBoxRoundedIcon,
  },
];

export const solutionArr = [
  {
    id: 1,
    title: "Solutions for 1-9 employees",
    image: sol1,
    paragraph:
      "Cut through the red tape and streamline your payroll process with Payonline’s intuitive solutions designed specifically for small businesses. Whether you have 1 or 9 employees, our Payroll Management System helps you effortlessly calculate wages, deductions, and taxes, ensuring compliance and saving you time. With automated features for payroll processing, tax filings, and reports, you can focus on growing your business while we handle the complexities of payroll management.",
  },
  {
    id: 2,
    title: "Solutions for 10-19 employees",
    image: sol2,
    paragraph:
      " As your team grows, managing payroll can become more complex. Payonline’s Payroll Management System is tailored to support businesses with 10 to 19 employees, simplifying the entire payroll process. Our solution automates payroll calculations, tax deductions, and compliance, ensuring your business stays on track. With features like easy report generation and employee self-service portals, you can save time and reduce errors, so you can focus on expanding your business while we handle the payroll complexities.",
  },
  {
    id: 3,
    title: "Solutions for 20-49 employees",
    image: sol3,
    paragraph:
      " As your workforce expands, managing payroll becomes increasingly challenging. Payonline’s Payroll Management System is designed to support businesses with 20 to 49 employees, offering advanced automation and comprehensive payroll features. Our solution simplifies payroll processing, tax compliance, benefits management, and employee reporting. With streamlined workflows, secure data storage, and detailed reporting tools, you can ensure accuracy and stay compliant, allowing you to focus on scaling your business without worrying about payroll complexities.",
  },
  {
    id: 4,
    title: "Solutions for 50-100 employees",
    image: sol4,
    paragraph:
      " As your business grows, payroll complexity increases. Payonline’s Payroll Management System is designed to support businesses with 50 to 100 employees, offering enterprise-level automation and seamless integration with your existing HR and financial systems. Our solution provides accurate payroll processing, tax calculations, benefits administration, and regulatory compliance, all in one platform. With advanced reporting, audit trails, and multi-location support, you can easily manage payroll across departments and regions, reducing manual errors and improving operational efficiency while focusing on strategic growth.",
  },
];
export const stepsArr = [
  {
    id: 1,
    title: "Request a Meeting",
    icon: ChatIcon,
    description:
      "Request a meeting with just one click using our smart link for easy scheduling.",
    step: "01-Step",
  },
  {
    id: 2,
    title: "Receive a Custom Plan",
    icon: CalendarMonthIcon,
    description:
      "Receive a tailored plan instantly with our smart link for personalized solutions.",
    step: "02-Step",
  },
  {
    id: 3,
    title: "Let’s Make it Happen",
    icon: HandshakeIcon,
    description:
      "Let’s make it happen—use our smart link to bring your plans to life effortlessly.",
    step: "03-Step",
  },
];

export const articleArr = [
  {
    id: 1,
    title: "by admin-January 5, 2023",
    paragraph: "Is it Time to Audit your Employee Benefits Package?",
    image: blog1,
  },
  {
    id: 2,
    title: "by admin-January 5, 2023",
    paragraph: "How Payroll works?",
    image: blog2,
  },
  {
    id: 3,
    title: "by admin-December 27, 2022",
    paragraph: "Smartlink Costs for Supplemental Payments to Employees",
    image: blog3,
  },
];

export const cardArr = [
  {
    id: 1,
    title: "Solutions by Industry",
    paragraph:
      "Learn how Payonline's payroll and HR software can help everyone accomplish their goals.",
    icon: FactoryIcon,
  },
  {
    id: 2,
    title: "Solutions by Role",
    paragraph:
      "Learn how Payonline’s payroll and HR software meets your specific needs. Payroll software can help.",
    icon: PersonIcon,
  },
  {
    id: 3,
    title: "Solutions by Business Size",
    paragraph:
      "Cut through the red tape with Payonline solutions for small business.Payroll software can help.",
    icon: ApartmentIcon,
  },
];

export const solutioniconArr = [
  {
    id: 1,
    title: "Time and Attandance",
    path: "Time and Attandance",
    icon: AccessTimeRoundedIcon,
    data:{
      
    }
  },
  {
    id: 2,
    title: "Schedule Exchange",
    path: "Schedule Exchange",

    icon: PendingActionsRoundedIcon,
  },
  {
    id: 3,
    title: "Time-off Requests",
    path: "Time-off Requests",
    icon: AlarmRoundedIcon,
  },
  {
    id: 4,
    title: "Web Time Clocks",
    path: "Web Time Clocks",
    icon: WorkHistoryIcon,
  },
  {
    id: 5,
    title: "Labour Allocation",
    path: "Labour Allocation",
    icon: PersonIcon,
  },
  {
    id: 6,
    title: "Labour Reports",
    path: "Labour Reports",
    icon: EventNoteIcon,
  },
];
export const videoArr = [
  {
    id: 1,
    image: testi21t,
  },
  {
    id: 2,
    image: testi22t,
  },
  {
    id: 3,
    image: testi23t,
  },
  {
    id: 4,
    image: testi24t,
  },
];
export const VideosectionArr = [
  {
    id: 1,
    paragraph:
      "Payroll has to be done right. If the client has problems with payroll and the provider, it comes right back to us. We know that when they go to Payonline, they’re going to be taken care of and everything’s done.",
    heading1: "- Stefan Schmertz, Managing Partner",
    image: testi21m,
  },
  {
    id: 2,
    paragraph:
      "an you make the logo bigger yes bigger bigger still the logo is too big can you pimp this powerpoint, need more geometry patterns. I love it, but can you invert all colors? there are more projects lined up charge extra?",
    heading1: "- Stephania Hazlitt, Managing Partner",
    image: testi22m,
  },
  {
    id: 3,
    paragraph:
      "Payroll has to be done right. If the client has problems with payroll and the provider, it comes right back to us. We know that when they go to Payonline, they’re going to be taken care of and everything’s done.",
    heading1: "- Wilburn Sloat, Managing Partner",
    image: testi23m,
  },
  {
    id: 4,
    heading1: "- Erik Vosberg, Managing Partner",
    paragraph:
      "Payroll has to be done right. If the client has problems with payroll and the provider, it comes right back to us. We know that when they go to Payonline, they’re going to be taken care of and everything’s done.",
    image: testi24m,
  },
];
export const teamMemberArr = [
  {
    name: "Malaya Kumar Rath",
    title: "CTO",
    imgSrc: team4,
    icon: LinkedInIcon,
    linkedinUrl: "https://www.linkedin.com/in/mkrath", // Add the actual LinkedIn URL
  },
  {
    name: "Sanjit Kissan",
    title: "Project Lead",
    imgSrc: ittea2,
    icon: LinkedInIcon,
    linkedinUrl: "https://www.linkedin.com/in/sanjitkissan", // Add the actual LinkedIn URL
  },
  {
    name: "Chinmay Kumar Jena",
    title: "FullStack Developer",
    imgSrc: itteam,
    icon: LinkedInIcon,
    linkedinUrl: "https://www.linkedin.com/in/chinmaykumarjena", // Add the actual LinkedIn URL
  },
  {
    name: "Shiva Swain",
    title: "FullStack Developer",
    imgSrc: dev2,
    icon: LinkedInIcon,
    linkedinUrl: "https://www.linkedin.com/in/shivaswain", // Add the actual LinkedIn URL
  },
  {
    name: "Jigyanshu Nayak",
    title: "FullStack Developer",
    imgSrc: dev1,
    icon: LinkedInIcon,
    linkedinUrl: "https://www.linkedin.com/in/jigyanshunayak", // Add the actual LinkedIn URL
  },
  {
    name: "Ashutosh Bag",
    title: "FullStack Developer",
    imgSrc: ittea3,
    icon: LinkedInIcon,
    linkedinUrl: "https://www.linkedin.com/in/jigyanshunayak", // Add the actual LinkedIn URL
  },
];


export const testimonialArr = [
  {
    id: 1,
    name: "- Shubhashree Khillar",
    image: testi11,
    paragraph:
      "We are very happy with the decision to switch to Payonline, and I am very pleased with the level of customer service provided.",
  },
  {
    id: 2,
    name: "- Pujarani Swain",
    image: testi12,
    paragraph:
      "This is due to their excellent service, competitive pricing and customer support. It’s throughly refresing to get such a personal touch",
  },
  {
    id: 3,
    name: "- Avilipsa Mohapatra",
    image: testi13,
    paragraph:
      "You will never find a better company to work with and a better product for the best price. We are extremely impressed with Payonline.",
  },
  {
    id: 4,
    name: "- Lipsa Das",
    image: testi11,
    paragraph:
      "We are very happy with the decision to switch to Payonline, and I am very pleased with the level of customer service provided.",
  },
  {
    id: 5,
    name: "- Jigyanshu Nayak",
    image: testi12,
    paragraph:
      "This is due to their excellent service, competitive pricing and customer support. It’s throughly refresing to get such a personal touch",
  },
  {
    id: 6,
    name: "- Ashutosh Bag",
    image: testi13,
    paragraph:
      "You will never find a better company to work with and a better product for the best price. We are extremely impressed with Payonline.",
  },
  {
    id: 7,
    name: "- P Krishnakantan",
    image: testi11,
    paragraph:
      "We are very happy with the decision to switch to Payonline, and I am very pleased with the level of customer service provided.",
  },
  {
    id: 8,
    name: "- Shiva Swain",
    image: testi12,
    paragraph:
      "This is due to their excellent service, competitive pricing and customer support. It’s throughly refresing to get such a personal touch",
  },
  {
    id: 9,
    name: "- Vivek Pradhan",
    image: testi13,
    paragraph:
      "You will never find a better company to work with and a better product for the best price. We are extremely impressed with Payonline.",
  },
];

export const galleryArr = [
  {
    id: 1,
    image: sol31,
  },
  {
    id: 2,
    image: sol32,
  },
  {
    id: 3,
    image: sol33,
  },
  {
    id: 4,
    image: sol34,
  },
  {
    id: 5,
    image: sol35,
  },
  {
    id: 6,
    image: sol36,
  },
  {
    id: 7,
    image: sol37,
  },
  {
    id: 8,
    image: sol38,
  },
  {
    id: 9,
    image: sol39,
  },
];

export const contactArr = [
  {
    country: "India",
    address: "Plot no-HIG-42, Jayadev Vihar, Bhubaneshwar, Odisha, 751013",
   
    phone: "9238003451",
  },
  {
    country: "India",
    address: "22 Capital of Texas West Hills",
   
    phone: "9238003451",
  },
  {
    country: "Equatorial Guinea",
    address: "22 Capital of Texas West Hills",
   
    phone: "9238003451",
  },
  {
    country: "Zimbabwe",
    address: "22 Capital of Texas West Hills",
    
    phone: "9238003451",
  },
  {
    country: "San Marino",
    address: "22 Capital of Texas West Hills",
   
    phone: "9238003451",
  },
  {
    country: "Ethiopia",
    address: "22 Capital of Texas West Hills",
 
    phone: "9238003451",
  },
];

export const latest1Arr = [
  {
    id: 1,
    title: "by admin-January 5, 2023",
    paragraph: "Is it Time to Audit your Employee Benefits Package?",
    image: blog1,
  },
  {
    id: 2,
    title: "by admin-January 5, 2023",
    paragraph:
      "California Supreme Court Adopts Test Broadening Definition of Employee",
    image: blog2,
  },
  {
    id: 3,
    title: "by admin-December 27, 2022",
    paragraph: "Payonline Costs for Supplemental Payments to Employees",
    image: blog3,
  },
];
export const latest2Arr = [
  {
    id: 1,
    title: "by admin-January 8, 2023",
    paragraph: "Do you Prefer an Online Time and Attendacne Solution?",
    image: blog4,
  },
  {
    id: 2,
    title: "by admin-January 8, 2023",
    paragraph: "A Time Clock that Works best on your Time and Budget",
    image: blog5,
  },
  {
    id: 3,
    title: "by admin-January 8, 2023",
    paragraph: "Take Human Resources Compliance to a New Level",
    image: blog6,
  },
];

export const blogImage = [
  {
    id: 1,
    title: "Is it Time to Audit your Employee Benefits Package?",
    image: news4,
    paragraph:
      "Regularly auditing your employee benefits package is a proactive approach to ensuring that your organization remains compliant, cost-effective, and attractive to current and potential employees. By taking the time to review and adjust your benefits, you can enhance employee satisfaction, improve retention.",
  },
  {
    id: 2,
    title:
      "California Supreme Court Adopts Test Broadening Definition of Employee",
    image: news2,
    paragraph:
      "The adoption of the ABC test by the California Supreme Court marks a significant shift in the classification of workers. Employers must take proactive steps to review and adjust their classification practices to comply with the new standard, ensuring that workers receive the appropriate protections and benefits. ",
  },
  {
    id: 3,
    title: "Payonline Costs for Supplemental Payments to Employees",
    image: news1,
    paragraph:
      "Paying online for supplemental payments to employees involves understanding the direct costs of the compensation, the taxes and withholdings required, and the processing costs associated with electronic payment systems. By leveraging online payment methods, organizations can improve efficiency, reduce costs, and enhance employee satisfaction. Implementing a robust payroll system and ensuring compliance with all relevant.",
  },
];
export const postArr = [
  {
    id: 1,
    title: "Is it Time to Audit your Employee Benefits Package?",
    image: news4,
  },
  {
    id: 2,
    title:
      "California Supreme Court Adopts Test Broadening Definition of Employee",
    image: news2,
  },
  {
    id: 3,
    title: "Payonline Costs for Supplemental Payments to Employees",
    image: news1,
  },
];

export const categoriesArr = [
  {
    id: 1,
    title: "Business Insurance",
  },
  {
    id: 2,
    title: "Compliance",
  },
  {
    id: 3,
    title: "Employee Benefits",
  },
  {
    id: 4,
    title: "Human Resources",
  },
  {
    id: 5,
    title: "Startup",
  },
];
export const archiveArr = [
  {
    id: 1,
    title: "January 2023",
  },
  {
    id: 2,
    title: "December 2022",
  },
  {
    id: 3,
    title: "April 2022",
  },
  {
    id: 4,
    title: "March 2022",
  },
  {
    id: 5,
    title: "February 2022",
  },
];
export const solutionbyArr = [
  { title: "Distribution", 
    imgSrc: service81,
  },
  { title: "Education", 
    imgSrc: service82,
  },
  { title: "Financial Institutions", 
    imgSrc:service83, 
  },
  { title: "Franchises", 
    imgSrc: service84, 
  },
  { title: "Healthcare", 
    imgSrc: service85, 
  },
  { title: "Hospitality", 
    imgSrc:service86, 
  },
  { title: "Manufacturing", 
    imgSrc:service87, 
   },
  { title: "Nonprofits", 
    imgSrc:service88,
  },
  { title: "Automobiles", 
    imgSrc: service89, 
  },

];
export const sliderArr=[
  {
    id:1,
    img:Slider1,
  },
  {
    id:2,
    img:Slider2,
  },
  {
    id:3,
    img:Slider3,
  },
];
export const teamArr = [
  {
    id: 1,
    image: team4,
    title: "Malaya Kumar Rath",
    heading: "CTO",
  },
  // {
  //   id: 2,
  //   image: ittea2,
  //   title: "Sanjit Kissan",
  //   heading: "Project Lead ",
  // },
  {
    id: 3,
    image: itteam,
    title: "Chinmay Kumar Jena",
    heading: "Sinior FullStack Developer ",
  },

  {
    id: 5,
    image: dev1,
    title: "Jigyanshu Nayak",
    heading: "Associate FullStack Developer",
  },
  {
    id: 6,
    image: ittea3,
    title: "Shubhashree Khilar",
    heading: "Application Developer",
  },
    {
    id: 4,
    image: dev2,
    title: "Arpita Das",
    heading: "UI/UX Graphics Designer",
  },
];
