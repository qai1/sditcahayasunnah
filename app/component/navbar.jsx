import React from "react";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-xl fixed w-full top-0 flex flex-row justify-center lg:justify-between px-[100px] py-5">
      <img src="/Logo.svg" alt="" className="hover:cursor-pointer" />
      <div className="hidden lg:flex items-center">
        <ul className="flex flex-row gap-5">
          <li className="text-[#075E34] flex flex-row gap-3 p-3 rounded-xl font-semibold text-xl hover:cursor-pointer">
            Tentang Kami <img src="navArrow.svg" alt="" className="w-[16px]" />
          </li>
          <li className="text-[#075E34] flex flex-row gap-3 p-3 rounded-xl font-semibold text-xl hover:cursor-pointer">
            Kurikulum <img src="navArrow.svg" alt="" className="w-[16px]" />
          </li>
          <li className="text-[#075E34] p-3 rounded-xl font-semibold text-xl hover:cursor-pointer">
            Karir
          </li>
          <li className="bg-[#075E34] p-3 rounded-xl font-semibold text-xl hover:cursor-pointer">
            PPDB
          </li>
        </ul>
      </div>
    </nav>
  );
}
