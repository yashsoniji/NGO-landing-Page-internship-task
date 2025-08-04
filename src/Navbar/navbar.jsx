import React from "react";
import Logo from "../assets/Logo.png";

function navbar() {
  return (
    <div className="flex justify-between mx-12 ">
      <img className="w-24" src={Logo} alt="nav-logo" />
      <div className="-ml-[57rem] mt-6">
        <p className="font-medium text-center text-sm">Helping</p>
        <p className="text-sm">Helping Hands</p>
      </div>
      <span>
        <button className="bg-blue-400 px-3 rounded-full py-2 text-sm text-white mt-9">
          Contact now
        </button>
      </span>
    </div>
  );
}

export default navbar;
