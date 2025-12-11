import { Button, type ButtonProps as ShadcnButtonProps } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type EpicVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "ghost"
  | "danger"
  | "link";

type EpicSize = "sm" | "md" | "lg" | "icon";

interface EpicButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: EpicVariant;
  size?: EpicSize;
  asChild?: boolean;
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

/* ----------------------------------------------
   Variant Mapping (Epic → Shadcn)
---------------------------------------------- */
const variantMap: Record<EpicVariant, ShadcnButtonProps["variant"]> = {
  primary: "default",
  secondary: "secondary",
  outline: "outline",
  ghost: "ghost",
  danger: "destructive",
  link: "link",
};

/* ----------------------------------------------
   Size Mapping (Epic → Shadcn)
---------------------------------------------- */
const sizeMap: Record<EpicSize, ShadcnButtonProps["size"]> = {
  sm: "sm",
  md: "default",
  lg: "lg",
  icon: "icon",
};

/* ----------------------------------------------
   EPIC BUTTON
---------------------------------------------- */
const EpicButton = ({
  variant = "primary",
  size = "md",
  className = "",
  asChild,
  onClick,
  ...props
}: EpicButtonProps) => {
  return (
    <Button
      variant={variantMap[variant]}
      size={sizeMap[size]}
      asChild={asChild}
      onClick={onClick}
      className={cn(
        "active:scale-95 transition-all duration-150 capitalize",
        className
      )}
      {...props}
    />
  );
};

export default EpicButton;
