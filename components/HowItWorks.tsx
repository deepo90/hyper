import React from "react";
import Image from "next/image";
import { Button } from "./ui/button";
import Asset1 from "@/public/assets/circle-moon.png";
import Asset2 from "@/public/assets/66895e2ee604027570210fca_plant blue rings icon.avif";
import Asset3 from "@/public/assets/66895e2ea1ca47575791c532_planet icon.avif";

const HowItWorks = () => {
  return (
    <div className="bg-[#2764c1] py-20 sm:py-16 lg:py-28">
      <div className="mx-auto w-full sm:max-w-4xl lg:max-w-6xl px-5 sm:px-6 lg:px-8">
        <h1 className="text-[#E3EEFF] text-5xl sm:text-5xl lg:text-7xl text-center font-bold">
          How it Works
        </h1>
        <div className="flex flex-row items-center justify-center gap-4 sm:gap-6 mt-10">
          <Button
            aria-label="Deploy Hyperlane now"
            className="bg-[#E3EEFF] text-[#03132E] text-lg sm:text-lg lg:text-xl font-bold rounded-full px-6 sm:px-8 py-4 sm:py-6 hover:bg-[#E3EEFF]"
          >
            Connect Now
          </Button>
          <Button
            aria-label="Request Hyperlane setup"
            className="bg-[#D639B9] text-[#E3EEFF] text-lg sm:text-lg lg:text-xl font-bold rounded-full px-6 sm:px-8 py-4 sm:py-6 hover:bg-[#D639B9]"
          >
            Build It For Me
          </Button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-14 sm:gap-8 lg:gap-16 mt-16 sm:mt-12 lg:mt-28">
          <div className="inline-flex items-start flex-col">
            <div className="inline-flex border-4 border-gray-400/40 rounded-full p-2">
              <Image
                src={Asset1}
                alt="Deploy Hyperlane icon"
                className="w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28"
                sizes="(max-width: 640px) 80px, (max-width: 1024px) 96px, 112px"
                loading="lazy"
              />
            </div>
            <h2 className="text-[#E3EEFF] text-2xl sm:text-3xl lg:text-4xl font-bold mt-4 sm:mt-6">
              Deploy Hyperlane
            </h2>
            <p className="text-[#E3EEFF] text-xl sm:text-lg lg:text-xl font-bold mt-3 sm:mt-4">
              Set up Hyperlane on your chain to receive & send messages anywhere
            </p>
          </div>
          <div className="inline-flex flex-col items-start">
            <div className="inline-flex border-4 border-gray-400/40 rounded-full p-2">
              <Image
                src={Asset2}
                alt="Create Warp Route icon"
                className="w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28"
                sizes="(max-width: 640px) 80px, (max-width: 1024px) 96px, 112px"
                loading="lazy"
              />
            </div>
            <h2 className="text-[#E3EEFF] text-2xl sm:text-3xl lg:text-4xl font-bold mt-4 sm:mt-6">
              Create Warp Route
            </h2>
            <p className="text-[#E3EEFF] text-xl sm:text-lg lg:text-xl font-bold mt-3 sm:mt-4">
              Bridge tokens to & from your chain easily in a few CLI commands
            </p>
          </div>
          <div className="inline-flex flex-col items-start">
            <div className="inline-flex border-4 border-gray-400/40 rounded-full p-2">
              <Image
                src={Asset3}
                alt="Launch Warp UI icon"
                className="w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28"
                sizes="(max-width: 640px) 80px, (max-width: 1024px) 96px, 112px"
                loading="lazy"
              />
            </div>
            <h2 className="text-[#E3EEFF] text-2xl sm:text-3xl lg:text-4xl font-bold mt-4 sm:mt-6">
              Launch Warp UI
            </h2>
            <p className="text-[#E3EEFF] text-xl sm:text-lg lg:text-xl font-bold mt-3 sm:mt-4">
              An out of the box UI for users to interact with your warp routes
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HowItWorks;