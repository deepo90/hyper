import React from "react";
import { Button } from "./ui/button";
import Link from "next/link";

const Footer = () => {
  return (
    <div className="bg-[#03132E] py-12 sm:py-16 lg:py-28">
      <div className="mx-auto w-full sm:max-w-4xl lg:max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-start justify-between gap-8 lg:gap-16">
          <div className="text-left max-w-md">
            <h1 className="text-[#E3EEFF] text-3xl lg:text-4xl font-semibold">
              Go interchain with Hyperlane
            </h1>
            <p className="text-[#A2B5D1] text-base sm:text-lg lg:text-xl font-semibold mt-3 sm:mt-4">
              Receive the latest updates on Hyperlane.
            </p>
            <div className="bg-[#2764c1] flex items-stretch rounded-lg overflow-hidden mt-4 sm:mt-6 p-0.5">
              <input
                type="email"
                className="bg-white text-base sm:text-lg lg:text-xl h-10 sm:h-12 rounded-lg rounded-r-none px-3 sm:px-4 py-2 sm:py-3 placeholder:font-semibold outline-none flex-grow"
                placeholder="Enter your email"
                aria-label="Email subscription input"
              />
              <Button
                aria-label="Subscribe to Hyperlane updates"
                className="bg-[#2764c1] text-base sm:text-lg lg:text-xl font-semibold h-10 sm:h-12 px-4 sm:px-6 hover:bg-[#2764c1]"
              >
                Subscribe
              </Button>
            </div>
          </div>
          <div className="flex flex-row items-center lg:items-start gap-6 sm:gap-8 lg:gap-16">
            <div className="flex flex-col items-start gap-4 sm:gap-6">
              <Link
                href="/"
                className="text-[#D639B9] text-3xl lg:text-4xl font-semibold hover:underline"
              >
                Careers
              </Link>
              <Link
                href="/"
                className="text-[#D639B9] text-3xl lg:text-4xl font-semibold hover:underline"
              >
                Bounty
              </Link>
              <Link
                href="/"
                className="text-[#D639B9] text-3xl lg:text-4xl font-semibold hover:underline"
              >
                Brand
              </Link>
              <Link
                href="/"
                className="text-[#738096] text-base sm:text-lg lg:text-xl font-semibold hover:underline"
              >
                Privacy Policy
              </Link>
            </div>
            <div className="flex flex-col items-start gap-4 sm:gap-6">
              <Link
                href="/"
                className="text-[#D639B9] text-3xl lg:text-4xl font-semibold hover:underline"
              >
                Twitter
              </Link>
              <Link
                href="/"
                className="text-[#D639B9] text-3xl lg:text-4xl font-semibold hover:underline"
              >
                Discord
              </Link>
              <Link
                href="/"
                className="text-[#D639B9] text-3xl lg:text-4xl font-semibold hover:underline"
              >
                Github
              </Link>
              <Link
                href="/"
                className="text-[#738096] text-base sm:text-lg lg:text-xl font-semibold hover:underline"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;