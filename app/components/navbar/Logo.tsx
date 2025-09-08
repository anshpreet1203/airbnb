"use client";
import { assets } from "@/public/Assets/assets";
import Image from "next/image";
import { useRouter } from "next/navigation";

import React from "react";

const Logo = () => {
  const router = useRouter();
  return (
    <div>
      <Image
        onClick={() => router.push("/")}
        width={100}
        height={100}
        className="hidden md:block cursor-pointer"
        alt="logo"
        src={assets.logo}
      />
    </div>
  );
};

export default Logo;
