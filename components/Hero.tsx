"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Button } from "./ui/button";
import Stars from "@/public/assets/668851567a3b1cd57d51ae40_bg-stars-lg.svg";
import Asset1 from "@/public/assets/6686cfacdbca8f6f95be3853_codepen icon.svg";
import Asset2 from "@/public/assets/celestia.svg";
import Asset3 from "@/public/assets/arb.avif";
import Asset4 from "@/public/assets/base.avif";
import Asset5 from "@/public/assets/starknet.svg";
import Asset6 from "@/public/assets/zksync.avif";
import Asset7 from "@/public/assets/eclipse.svg";
import Asset8 from "@/public/assets/gelato.avif";
import Asset9 from "@/public/assets/caldera.avif";
import Asset10 from "@/public/assets/eth.avif";
import Asset11 from "@/public/assets/optimism.avif";
import Helmet from "@/public/assets/helmet.avif";
import Logx from "@/public/assets/logx.svg";
import Forma from "@/public/assets/forma.avif";
import Merkly from "@/public/assets/merkly.avif";
import Velodrome from "@/public/assets/velodrome.svg";
import Eco from "@/public/assets/eco.svg";
import Decent from "@/public/assets/decent.svg";
import Everclear from "@/public/assets/everclear.svg";
import Superform from "@/public/assets/superform.svg";
import Mitosis from "@/public/assets/mitosis.svg";
import Skip from "@/public/assets/skip.svg";
import ConnectModal from "./ConnectModal";

const Hero = () => {
  const [show, setShow] = useState(false);

  return (
    <>
      <style jsx global>{`
        @keyframes slowBounce {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-20px);
          }
        }
        .animate-slowBounce {
          animation: slowBounce 3s ease-in-out infinite;
        }
      `}</style>
      <div className="relative min-h-[95vh] w-full bg-[#2764c1] flex items-center justify-center overflow-hidden py-12 sm:py-24 lg:py-48">
        <Image
          src={Helmet}
          className="absolute -bottom-28 right-[-20vw] sm:right-[-15vw] lg:right-[-10vw] w-[min(900px,50vw)] object-contain hidden lg:block animate-slowBounce"
          alt="Decorative helmet"
          sizes="(max-width: 1024px) 0vw, 50vw"
          loading="lazy"
        />
        <Image
          src={Stars}
          alt="Decorative background stars"
          className="absolute inset-0 w-full h-full object-cover"
          sizes="100vw"
          loading="lazy"
        />
        <div className="mx-auto w-full sm:max-w-4xl lg:max-w-6xl px-5 sm:px-6 lg:px-8 py-8 sm:py-10 z-10 relative">
          <h1 className="text-[#E3EEFF] text-6xl sm:text-6xl lg:text-[100px] font-semibold leading-14 lg:leading-[88px] text-left">
            Interoperability <br /> for Eclipse
          </h1>
          <p className="text-[#E3EEFF] text-xl lg:text-3xl font-medium leading-normal sm:leading-8 lg:leading-9 mt-6 sm:mt-10 lg:mt-14 text-left max-w-2xl">
            Hyperlane is the open interoperability framework <br /> to connect
            anywhere onchain
          </p>
          <div className="flex flex-row items-center gap-3 sm:gap-4 mt-6 sm:mt-8 lg:mt-10">
            <Button
              onClick={() => setShow(true)}
              aria-label="Start building with Hyperlane"
              className="bg-[#E3EEFF] hover:bg-[#E3EEFF]/95 text-[#03132E] text-base sm:text-lg lg:text-xl font-bold rounded-full h-10 sm:h-12 px-6 sm:px-8 flex items-center justify-center w-auto cursor-pointer"
            >
              Start Building
              <Image
                src={Asset1}
                className="w-4 h-4 sm:w-5 sm:h-5 ml-2"
                alt="Codepen icon"
                sizes="20px"
                loading="lazy"
              />
            </Button>
            <Button
              onClick={() => setShow(true)}
              aria-label="Request Hyperlane setup"
              className="bg-[#D639B9] hover:bg-[#D639B9]/80 text-white text-base sm:text-lg lg:text-xl font-bold rounded-full h-10 sm:h-12 px-6 sm:px-8 flex items-center justify-center w-auto cursor-pointer"
            >
              Build It For Me
            </Button>
          </div>
          <div className="space-y-4 sm:space-y-6 mt-8">
            <div>
              <p className="text-[#E3EEFF] text-lg sm:text-xl lg:text-2xl font-medium text-left">
                Chains
              </p>
              <div className="flex overflow-hidden justify-start gap-3 sm:gap-4 lg:gap-6 mt-3 sm:mt-4">
                <Image
                  src={Asset2}
                  alt="Celestia logo"
                  className="w-8 h-8 sm:w-10 sm:h-10 rounded-full"
                  sizes="40px"
                  loading="lazy"
                />
                <Image
                  src={Asset3}
                  alt="Arbitrum logo"
                  className="w-8 h-8 sm:w-10 sm:h-10 rounded-full"
                  sizes="40px"
                  loading="lazy"
                />
                <Image
                  src={Asset4}
                  alt="Base logo"
                  className="w-8 h-8 sm:w-10 sm:h-10 rounded-full"
                  sizes="40px"
                  loading="lazy"
                />
                <Image
                  src={Asset5}
                  alt="Starknet logo"
                  className="w-8 h-8 sm:w-10 sm:h-10 rounded-full"
                  sizes="40px"
                  loading="lazy"
                />
                <Image
                  src={Asset6}
                  alt="zkSync logo"
                  className="w-8 h-8 sm:w-10 sm:h-10 rounded-full"
                  sizes="40px"
                  loading="lazy"
                />
                <Image
                  src={Asset7}
                  alt="Eclipse logo"
                  className="w-8 h-8 sm:w-10 sm:h-10 rounded-full"
                  sizes="40px"
                  loading="lazy"
                />
                <Image
                  src={Asset8}
                  alt="Gelato logo"
                  className="w-8 h-8 sm:w-10 sm:h-10 rounded-full"
                  sizes="40px"
                  loading="lazy"
                />
                <Image
                  src={Asset9}
                  alt="Caldera logo"
                  className="w-8 h-8 sm:w-10 sm:h-10 rounded-full"
                  sizes="40px"
                  loading="lazy"
                />
                <Image
                  src={Asset10}
                  alt="Ethereum logo"
                  className="w-8 h-8 sm:w-10 sm:h-10 rounded-full"
                  sizes="40px"
                  loading="lazy"
                />
                <Image
                  src={Asset11}
                  alt="Optimism logo"
                  className="w-8 h-8 sm:w-10 sm:h-10 rounded-full"
                  sizes="40px"
                  loading="lazy"
                />
              </div>
            </div>
            <div>
              <p className="text-[#E3EEFF] text-lg sm:text-xl lg:text-2xl font-medium text-left">
                Apps
              </p>
              <div className="flex overflow-hidden justify-start gap-3 sm:gap-4 lg:gap-6 mt-3 sm:mt-4">
                <Image
                  src={Logx}
                  alt="Logx logo"
                  className="w-8 h-8 sm:w-10 sm:h-10 rounded-full"
                  sizes="40px"
                  loading="lazy"
                />
                <Image
                  src={Forma}
                  alt="Forma logo"
                  className="w-8 h-8 sm:w-10 sm:h-10 rounded-full"
                  sizes="40px"
                  loading="lazy"
                />
                <Image
                  src={Merkly}
                  alt="Merkly logo"
                  className="w-8 h-8 sm:w-10 sm:h-10 rounded-full"
                  sizes="40px"
                  loading="lazy"
                />
                <Image
                  src={Velodrome}
                  alt="Velodrome logo"
                  className="w-8 h-8 sm:w-10 sm:h-10 rounded-full"
                  sizes="40px"
                  loading="lazy"
                />
                <Image
                  src={Eco}
                  alt="Eco logo"
                  className="w-8 h-8 sm:w-10 sm:h-10 rounded-full"
                  sizes="40px"
                  loading="lazy"
                />
                <Image
                  src={Decent}
                  alt="Decent logo"
                  className="w-8 h-8 sm:w-10 sm:h-10 rounded-full"
                  sizes="40px"
                  loading="lazy"
                />
                <Image
                  src={Everclear}
                  alt="Everclear logo"
                  className="w-8 h-8 sm:w-10 sm:h-10 rounded-full"
                  sizes="40px"
                  loading="lazy"
                />
                <Image
                  src={Superform}
                  alt="Superform logo"
                  className="w-8 h-8 sm:w-10 sm:h-10 rounded-full"
                  sizes="40px"
                  loading="lazy"
                />
                <Image
                  src={Mitosis}
                  alt="Mitosis logo"
                  className="w-8 h-8 sm:w-10 sm:h-10 rounded-full"
                  sizes="40px"
                  loading="lazy"
                />
                <Image
                  src={Skip}
                  alt="Skip logo"
                  className="w-8 h-8 sm:w-10 sm:h-10 rounded-full"
                  sizes="40px"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <ConnectModal showModal={show} toggleModal={() => setShow(!show)} />
    </>
  );
};

export default Hero;