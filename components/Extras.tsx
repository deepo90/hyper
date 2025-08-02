import React from "react";

const Extras = () => {
  return (
    <div className="bg-[#03132E] py-12 sm:py-16 lg:py-24">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-7 mx-auto w-full max-w-[90%] sm:max-w-4xl lg:max-w-6xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="bg-[#E3EEFF] flex flex-col items-center justify-center rounded-xl py-8 sm:py-10 lg:py-14">
          <p className="text-[#03132E] text-5xl sm:text-6xl lg:text-[90px] font-semibold leading-tight sm:leading-snug lg:leading-[100px]">
            140+
          </p>
          <p className="text-[#03132E] text-xl sm:text-2xl lg:text-3xl font-bold mt-2 sm:mt-3">
            Chains Connected
          </p>
        </div>
        <div className="bg-[#E3EEFF] flex flex-col items-center justify-center rounded-xl py-8 sm:py-10 lg:py-14">
          <p className="text-[#03132E] text-5xl sm:text-6xl lg:text-[90px] font-semibold leading-tight sm:leading-snug lg:leading-[100px]">
            $8B+
          </p>
          <p className="text-[#03132E] text-xl sm:text-2xl lg:text-3xl font-bold mt-2 sm:mt-3">
            Value Bridged
          </p>
        </div>
        <div className="bg-[#E3EEFF] flex flex-col items-center justify-center rounded-xl py-8 sm:py-10 lg:py-14">
          <p className="text-[#03132E] text-5xl sm:text-6xl lg:text-[90px] font-semibold leading-tight sm:leading-snug lg:leading-[100px]">
            5
          </p>
          <p className="text-[#03132E] text-xl sm:text-2xl lg:text-3xl font-bold mt-2 sm:mt-3">
            VMs Supported
          </p>
        </div>
      </div>
    </div>
  );
};

export default Extras;