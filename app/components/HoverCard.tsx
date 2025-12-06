import React from "react";
import type { ElementType, ComponentPropsWithoutRef } from "react";

type Accent = "purple" | "violet" | "indigo" | "fuchsia" | "pink" | "white";
type Scale = "none" | "sm" | "md" | "lg";

type HoverCardProps<T extends ElementType = "div"> = {
  children: React.ReactNode;
  className?: string;
  /** 控制浮动强度：none/sm/md/lg */
  scale?: Scale;
  /** 控制悬停时的色彩氛围（无边框，仅轻微底色） */
  accent?: Accent;
  /** 元素类型，默认 div，可设为 li、article 等 */
  as?: T;
  /** 兼容旧用法：true 则等价于 scale='md'，false 等价于 scale='none' */
  float?: boolean;
} & ComponentPropsWithoutRef<T>;

export default function HoverCard<T extends ElementType = "div">({
  children,
  className = "",
  scale = "md",
  accent = "purple",
  as,
  float,
  ...rest
}: HoverCardProps<T>) {
  // 兼容旧 props
  if (typeof float === "boolean") {
    scale = float ? "md" : "none";
  }

  const accentMap: Record<Accent, string> = {
    purple: "hover:bg-purple-500/10",
    violet: "hover:bg-violet-500/10",
    indigo: "hover:bg-indigo-500/10",
    fuchsia: "hover:bg-fuchsia-500/10",
    pink: "hover:bg-pink-500/10",
    white: "hover:bg-white/10",
  };

  const scaleMap: Record<Scale, string> = {
    none: "",
    sm: " hover:scale-[1.01]",
    md: " hover:scale-[1.02]",
    lg: " hover:scale-[1.03]",
  };

  const accentCls = accentMap[accent];
  const scaleCls = scaleMap[scale];

  const base =
    "bg-white/5 backdrop-blur-sm rounded-xl p-5 transition-all duration-300 hover:shadow-lg hover:shadow-black/20";
  const perfCls = scale !== "none" ? " transform-gpu will-change-transform" : "";

  const Component = (as || "div") as any;
  return (
    <Component className={base + " " + accentCls + perfCls + scaleCls + (className ? ` ${className}` : "")} {...rest}>
      {children}
    </Component>
  );
}