import React from "react";
import { inb1 } from "@/assets/OurSolution";
import CommonSlider from "@/components/common components/CommonSlider";
import Mainlayout from "@/layout/Mainlayout";
import Card1 from "@/components/Blog/Card1";
import Card2 from "@/components/Blog/Card2";

const data = {
  img: inb1,
  cont1: "HOME - BLOG",
  cont2: "Blog",
};

export default function blog() {
  return (
    <Mainlayout>
      <CommonSlider data={data} />
      <Card1 />
      <Card2 />
    </Mainlayout>
  );
}
