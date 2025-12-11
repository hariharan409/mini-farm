import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface EpicHeadingProps {
  children: ReactNode;
  className?: string;
  level?: 1 | 2 | 3 | 4 | 5 | 6;
}

const EpicHeading = ({
  children,
  className = "",
  level = 2
}: EpicHeadingProps) => {
  const Tag = `h${level}` as keyof JSX.IntrinsicElements;

  const sizes: Record<number, string> = {
    1: "text-3xl font-bold",
    2: "text-2xl font-semibold",
    3: "text-xl font-semibold",
    4: "text-lg font-medium",
    5: "text-base font-medium",
    6: "text-xs font-normal",
  };

  return (
    <Tag className={cn(sizes[level], "text-foreground tracking-tight", className)}>
      {children}
    </Tag>
  );
};

export default EpicHeading;
