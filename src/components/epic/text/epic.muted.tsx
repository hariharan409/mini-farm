import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface EpicMutedProps {
  children: ReactNode;
  className?: string;
}

const EpicMuted = ({ children, className = "" }: EpicMutedProps) => {
  return (
    <span className={cn("text-xs text-muted-foreground", className)}>
      {children}
    </span>
  );
};

export default EpicMuted;
