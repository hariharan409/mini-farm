import { forwardRef } from "react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import EpicHeading from "@/components/epic/text/epic.heading";

interface EpicInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  className?: string;
}

const EpicInput = forwardRef<HTMLInputElement, EpicInputProps>(
  ({ label, error, className = "", ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1">
        {label && (
          <EpicHeading level={5} className="font-medium">
            {label}
          </EpicHeading>
        )}

        <Input
          ref={ref}
          className={cn(
            "border-border focus-visible:ring-primary",
            error && "border-destructive",
            className
          )}
          {...props}
        />

        {error && (
          <EpicHeading level={6} className="text-destructive">
            {error}
          </EpicHeading>
        )}
      </div>
    );
  }
);

EpicInput.displayName = "EpicInput";

export default EpicInput;
