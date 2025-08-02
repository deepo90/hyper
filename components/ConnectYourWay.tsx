"use client"

import React, { useState } from "react";
import Image from "next/image";
import RotatingMoon from "@/public/assets/rotating-moon.png";
import { Button } from "./ui/button";
import Asset1 from "@/public/assets/66895e2ea1ca47575791c532_planet icon.avif";
import Asset2 from "@/public/assets/66895e2ee604027570210fca_plant blue rings icon.avif";
import Asset3 from "@/public/assets/6686e5bf0fa7a4ffd41ebfb5_spaceman full body.avif";
import Asset4 from "@/public/assets/smooth-bridging.svg";
import Asset5 from "@/public/assets/interop.svg";
import ConnectModal from "./ConnectModal";

const ConnectYourWay = () => {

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
      <div className="bg-[#03132E] py-12 pt-0 sm:pt-0 sm:py-16 lg:py-24 lg:pt-0 relative overflow-hidden">
        <Image
          src={RotatingMoon}
          alt="Decorative rotating moon"
          className="absolute top-0 w-[min(800px,90vw)] right-[-20vw] sm:right-[-15vw] lg:right-[-10vw] object-contain animate-spin animate-slowBounce"
          sizes="(max-width: 640px) 90vw, (max-width: 1024px) 50vw, 800px"
          loading="lazy"
        />
        <div className="mx-auto w-full sm:max-w-4xl lg:max-w-6xl px-5 sm:px-6 lg:px-8 z-10 relative">
          <h1 className="text-[#E3EEFF] text-4xl sm:text-5xl lg:text-7xl text-center font-semibold">
            Connect Your Way
          </h1>
          <div className="mt-16 lg:mt-28">
            <div className="bg-[#D639B9] rounded-3xl pb-2">
              <div className="grid grid-cols-1 lg:grid-cols-3 items-center bg-[#2764c1] rounded-3xl p-6 sm:p-8 lg:p-10 overflow-hidden">
                <div className="col-span-1 lg:col-span-2 space-y-6">
                  <div className="flex flex-col sm:flex-row justify-between gap-4">
                    <p className="text-[#E3EEFF] text-2xl sm:text-3xl lg:text-[40px] font-semibold text-left">
                      Permissionless Expansion
                    </p>
                    <Button
                      onClick={() => setShow(true)}
                      aria-label="Deploy Hyperlane now"
                      className="bg-[#E3EEFF] text-[#03132E] text-base sm:text-lg lg:text-xl font-bold rounded-full h-10 sm:h-12 px-6 sm:px-8 hover:bg-[#E3EEFF] !w-fit cursor-pointer"
                    >
                      Connect Now
                    </Button>
                  </div>
                  <div className="bg-[#03132E] rounded-2xl p-6 sm:p-8 space-y-6">
                    <div className="flex flex-row items-center gap-4 sm:gap-8">
                      <Image
                        src={Asset1}
                        alt="DIY deployment icon"
                        className="w-12 h-12 sm:w-16 sm:h-16"
                        sizes="64px"
                        loading="lazy"
                      />
                      <div>
                        <p className="text-[#E3EEFF] text-xl sm:text-2xl font-bold">
                          Don&apos;t wait, DIY
                        </p>
                        <p className="text-[#E3EEFF] text-lg lg:text-xl font-medium">
                          Don&apos;t wait for other interop/bridge providers to
                          support your chain. Self-deploy Hyperlane out of the
                          box.
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-row items-center gap-4 sm:gap-8">
                      <Image
                        src={Asset2}
                        alt="Network effects icon"
                        className="w-12 h-12 sm:w-16 sm:h-16"
                        sizes="64px"
                        loading="lazy"
                      />
                      <div>
                        <p className="text-[#E3EEFF] text-xl sm:text-2xl font-bold">
                          Network Effects
                        </p>
                        <p className="text-[#E3EEFF] text-lg sm:text-lg lg:text-xl font-medium">
                          Deploy Hyperlane once → connect to every future chain.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="relative col-span-1 hidden lg:block">
                  <Image
                    src={Asset3}
                    alt="Spaceman illustration"
                    className="absolute w-[min(950px,90%)] -mt-40 object-contain animate-slowBounce"
                    sizes="(max-width: 1024px) 0vw, 950px"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mt-4 sm:mt-6">
              <div className="col-span-1">
                <div className="bg-[#D639B9] rounded-3xl pb-2 h-full">
                  <div className="flex flex-col justify-between bg-[#162B4C] rounded-3xl p-6 h-full">
                    <div className="space-y-4">
                      <h1 className="text-[#E3EEFF] text-2xl sm:text-3xl lg:text-4xl font-semibold">
                        Customizable Security
                      </h1>
                      <p className="text-[#E3EEFF] text-lg sm:text-lg lg:text-xl font-medium">
                        Choose security modules that meet your evolving needs.
                        Use your validators, set rate limits, and leverage $5B
                        in economic security via the Hyperlane AVS.
                      </p>
                    </div>
                    <Button
                      aria-label="View Hyperlane documentation"
                      className="w-fit bg-[#E3EEFF] text-[#03132E] text-base sm:text-lg lg:text-xl font-semibold rounded-full h-10 sm:h-12 px-6 sm:px-8 hover:bg-[#E3EEFF] mt-4"
                    >
                      See Docs
                    </Button>
                  </div>
                </div>
              </div>
              <div className="col-span-1 space-y-4 sm:space-y-6">
                <div className="bg-[#D639B9] rounded-3xl pb-2">
                  <div className="bg-[#162B4C] rounded-3xl p-6">
                    <div className="flex items-center gap-4">
                      <Image
                        src={Asset4}
                        className="w-8 h-8 sm:w-9 sm:h-9 mt-1"
                        alt="Smooth bridging icon"
                        sizes="36px"
                        loading="lazy"
                      />
                      <h1 className="text-[#E3EEFF] text-2xl sm:text-3xl lg:text-4xl font-semibold">
                        Smooth Bridging
                      </h1>
                    </div>
                    <p className="text-[#E3EEFF] text-lg sm:text-lg lg:text-xl font-medium mt-4">
                      With Warp Routes, connect any token with no-slippage
                      bridging that&apos;s affordable and fast.
                    </p>
                  </div>
                </div>

                <div className="bg-[#D639B9] rounded-3xl pb-2">
                  <div className="bg-[#162B4C] rounded-3xl p-6">
                    <div className="flex items-center gap-4">
                      <Image
                        src={Asset5}
                        className="w-8 h-8 sm:w-9 sm:h-9 mt-1"
                        alt="Interop ownership icon"
                        sizes="36px"
                        loading="lazy"
                      />
                      <h1 className="text-[#E3EEFF] text-2xl sm:text-3xl lg:text-4xl font-semibold">
                        Own your Interop
                      </h1>
                    </div>
                    <p className="text-[#E3EEFF] text-lg sm:text-lg lg:text-xl font-medium mt-4">
                      Generate yield and set/subsidize fees on the bridging
                      volume you relay. No lock-in with an entirely open source
                      stack.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ConnectModal showModal={show} toggleModal={() => setShow(!show)} />
    </>
  );
};

export default ConnectYourWay;