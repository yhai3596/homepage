"use client";
import React from "react";

type TitleWithIconProps = {
  title: string;
  icon: React.ReactNode;
  gradient: string; // e.g. "from-violet-500 to-purple-600"
  size?: "sm" | "md";
  className?: string;
};

export default function TitleWithIcon({
  title,
  icon,
  gradient,
  size = "md",
  className = "",
}: TitleWithIconProps) {
  const boxSize = size === "sm" ? "w-8 h-8" : "w-10 h-10";
  const iconSize = size === "sm" ? "w-5 h-5" : "w-6 h-6";

  return (
    <div className={`flex items-center gap-3 group ${className}`}>
      <div
        className={`flex-shrink-0 ${boxSize} rounded-lg bg-gradient-to-r ${gradient} flex items-center justify-center transition-transform duration-200 ring-1 ring-white/10 group-hover:scale-105 group-hover:ring-purple-400/40`}
      >
        <div className={`${iconSize} text-white/90`}>{icon}</div>
      </div>
      <h3 className="text-lg font-medium text-white/90 group-hover:text-white">
        {title}
      </h3>
    </div>
  );
}