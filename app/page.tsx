import React from "react";
import Extras from "@/components/Extras";
import Hero from "@/components/Hero";
import ConnectYourWay from "@/components/ConnectYourWay";
import HowItWorks from "@/components/HowItWorks";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

const Page = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <Extras />
      <ConnectYourWay />
      <HowItWorks />
      <Footer />
    </>
  );
};

export default Page;