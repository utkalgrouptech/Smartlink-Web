import React from "react";
import { ReactElement, useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import ResponsiveNaveBar from "./ResponsiveNavBar";
import Head from "next/head";

type Prop = {
  title?: string;
  children: ReactElement | ReactElement[];
};
export default function Mainlayout({ children, title = "Pay" }: Prop) {
  return (
    <>
    <Head>
      <link rel="icon" href="./logo.png" className="w-auto h-40"></link> 
    </Head>
      <Header />
<ResponsiveNaveBar/>
      <>{children}</>
      <Footer/>
    </>
  );
}
