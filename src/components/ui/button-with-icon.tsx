"use client";

import { ArrowUpRight } from "lucide-react";

interface ButtonWithIconProps {
  children?: React.ReactNode;
  href?: string;
  className?: string;
}

const ButtonWithIcon = ({ children = "Let's Collaborate", href = "#contact", className = "" }: ButtonWithIconProps) => {
  return (
    <a
      href={href}
      className={`relative inline-flex items-center text-sm font-medium rounded-full h-12 p-1 ps-6 pe-14 group transition-all duration-500 hover:ps-14 hover:pe-6 w-fit overflow-hidden cursor-pointer bg-brand text-white ${className}`}
    >
      <span className="relative z-10 transition-all duration-500">
        {children}
      </span>
      <div className="absolute right-1 w-10 h-10 bg-white text-black rounded-full flex items-center justify-center transition-all duration-500 group-hover:right-[calc(100%-44px)] group-hover:rotate-45">
        <ArrowUpRight size={16} />
      </div>
    </a>
  );
};

export default ButtonWithIcon;
