"use client";

import React, { useState } from "react";
import Image from "next/image";
import Logo from "@/public/assets/logo.svg";
import Link from "next/link";
import { Button } from "./ui/button";
import ConnectModal from "./ConnectModal";

const Navbar = () => {
  const [show, setShow] = useState(false);

  return (
    <>
      <div className="w-full absolute top-0 z-50">
        <div className="mx-auto w-full max-w-6xl flex items-center justify-between border-b px-5 py-6">
          <Image src={Logo} alt="Hyperlane" className="size-[28%] sm:size-[15%]" />
          <div className="flex items-center gap-8">
            <Link
              href={"/"}
              className="text-[#E3EEFF] text-lg font-bold hidden md:block"
            >
              Foundation
            </Link>
            <Link
              href={"/"}
              className="text-[#E3EEFF] text-lg font-bold hidden md:block"
            >
              Expansion
            </Link>
            <Link
              href={"/"}
              className="text-[#E3EEFF] text-lg font-bold hidden md:block"
            >
              Docs
            </Link>
            <Link
              href={"/"}
              className="text-[#E3EEFF] text-lg font-bold hidden md:block"
            >
              Careers
            </Link>
            <Link
              href={"/"}
              className="text-[#E3EEFF] text-lg font-bold hidden md:block"
            >
              Blog
            </Link>
            <Link
              href={"/"}
              className="text-[#E3EEFF] text-lg font-bold hidden md:block"
            >
              Explorer
            </Link>
            <Button
              onClick={() => setShow(true)}
              className="bg-[#03132E] text-base md:text-lg font-bold rounded-full px-4 md:px-6 md:py-5 pb-3 md:pb-6 cursor-pointer"
            >
              Connect Wallet
            </Button>
          </div>
        </div>
      </div>

      <ConnectModal showModal={show} toggleModal={() => setShow(!show)} />
    </>
  );
};

export default Navbar; 