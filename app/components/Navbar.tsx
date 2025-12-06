"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const baseLink = "relative px-3 py-1 rounded-md transition-all duration-200";
  const active = [
    "text-white",
    "bg-white/10",
    "shadow-lg shadow-purple-500/20",
    "-translate-y-[1px]",
    "underline underline-offset-4 decoration-purple-400"
  ].join(" ");
  const inactive = [
    "text-white/70",
    "hover:text-white",
    "hover:bg-white/5",
    "hover:-translate-y-[1px]",
    "hover:shadow-md hover:shadow-white/10"
  ].join(" ");

  return (
    <nav className="fixed top-0 left-0 right-0 z-20 backdrop-blur-xl bg-white/10 shadow-lg shadow-purple-500/10">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center gap-6 text-sm md:text-base">
        <Link href="/" className={`${baseLink} ${pathname === "/" ? active : "text-white/90 hover:text-white hover:bg-white/5 hover:-translate-y-[1px]"}`} aria-current={pathname === "/" ? "page" : undefined}>Alan GEO实施教练</Link>
        <Link href="/about" className={`${baseLink} ${pathname === "/about" ? active : inactive}`} aria-current={pathname === "/about" ? "page" : undefined}>关于我</Link>
        <Link href="/projects" className={`${baseLink} ${pathname === "/projects" ? active : inactive}`} aria-current={pathname === "/projects" ? "page" : undefined}>项目经验</Link>
        <Link href="/roadmap" className={`${baseLink} ${pathname === "/roadmap" ? active : inactive}`} aria-current={pathname === "/roadmap" ? "page" : undefined}>AI路线图</Link>
        <Link href="/blog" className={`${baseLink} ${pathname === "/blog" ? active : inactive}`} aria-current={pathname === "/blog" ? "page" : undefined}>博客文章</Link>
        <Link href="/contact" className={`ml-auto ${baseLink} ${pathname === "/contact" ? active : "text-white/90 hover:text-white"}`} aria-current={pathname === "/contact" ? "page" : undefined}>联系方式</Link>
      </div>
    </nav>
  );
}