import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface EpicCardProps {
  children: ReactNode;
  className?: string;
  variant?: "flat" | "shadow" | "soft" | "strong";
  padding?: "none" | "sm" | "md" | "lg";
  rounded?: "md" | "lg" | "xl" | "full";
  onClick?: () => void;
}

const EpicCard = ({
  children,
  className = "",
  variant = "shadow",
  padding = "md",
  rounded = "xl",
  ...props
}: EpicCardProps) => {
  const variantClasses: Record<string, string> = {
    flat: "shadow-none",
    shadow: "shadow",
    soft: "shadow-sm",
    strong: "shadow-md",
  };

  const paddingClasses: Record<string, string> = {
    none: "p-0",
    sm: "p-2",
    md: "p-4",
    lg: "p-6",
  };

  const roundedClasses: Record<string, string> = {
    md: "rounded-md",
    lg: "rounded-lg",
    xl: "rounded-xl",
    full: "rounded-3xl",
  };

  // -------------------------------
  // 🚀 DEFAULT MICRO-INTERACTION STYLE
  // -------------------------------
  const interactiveCard =
  "border border-border " +
  "transition-all duration-300 ease-[cubic-bezier(0.22,0.61,0.36,1)] " +
  "hover:scale-[1.04] hover:-translate-y-1 " +
  "hover:shadow-[0_8px_25px_rgba(0,0,0,0.12)] " +
  "hover:border-brand-300 hover:shadow-brand-500/30 " +
  "hover:bg-white/70 backdrop-blur-[2px] cursor-pointer";

  return (
    <Card
    onClick={props.onClick}
      className={cn(
        variantClasses[variant],
        paddingClasses[padding],
        roundedClasses[rounded],
        interactiveCard,
        "border-border",
        className
      )}
      {...props}
    >
      {children}
    </Card>
  );
};

export default EpicCard;
