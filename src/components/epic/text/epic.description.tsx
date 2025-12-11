import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface EpicDescriptionProps {
  children: ReactNode;
  className?: string;
}

const EpicDescription = ({ children, className = "" }: EpicDescriptionProps) => {
  return (
    <p className={cn("text-sm text-muted-foreground leading-relaxed", className)}>
      {children}
    </p>
  );
};

export default EpicDescription;
