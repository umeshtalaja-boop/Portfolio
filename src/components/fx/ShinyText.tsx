import type { ReactNode } from "react";

/** ReactBits-style ShinyText: a light sweep travels across the text. */
export default function ShinyText({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`bg-clip-text text-transparent ${className}`}
      style={{
        backgroundImage: "linear-gradient(110deg,#8d8d96 38%,#fff 50%,#8d8d96 62%)",
        backgroundSize: "220% 100%",
        animation: "shine 4s linear infinite",
      }}
    >
      {children}
    </span>
  );
}
