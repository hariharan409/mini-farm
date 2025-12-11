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

  const interactiveClasses =
    "transition-all duration-200 hover:scale-[1.07] hover:shadow-lg hover:border-brand-300 hover:border-2 cursor-pointer";

  return (
    <Card
    onClick={props.onClick}
      className={cn(
        variantClasses[variant],
        paddingClasses[padding],
        roundedClasses[rounded],
        interactiveClasses,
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
