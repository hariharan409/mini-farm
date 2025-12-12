import { useState } from "react";
import { cn } from "@/lib/utils";

interface EpicImageProps {
  src: string;
  alt?: string;
  rounded?: "none" | "sm" | "md" | "lg" | "full";
  aspect?: "square" | "video" | "wide" | "tall" | "auto";
  className?: string;
}

const GLOBAL_FALLBACK = "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=800&q=80&auto=format";

const aspectClasses = {
  square: "aspect-square",
  video: "aspect-video",
  wide: "aspect-[16/7]",
  tall: "aspect-[3/4]",
  auto: "",
};

const roundedClasses = {
  none: "",
  sm: "rounded-sm",
  md: "rounded-md",
  lg: "rounded-lg",
  full: "rounded-full",
};

const EpicImage = ({
  src,
  alt = "",
  rounded = "md",
  aspect = "auto",
  className,
}: EpicImageProps) => {
  const [failed, setFailed] = useState(false);

  return (
    <img
      src={failed ? GLOBAL_FALLBACK : src}
      alt={alt}
      onError={() => setFailed(true)}
      className={cn(
        "w-full h-full object-cover transition-opacity duration-300 animate-zoomSlow",
        aspectClasses[aspect],
        roundedClasses[rounded],
        className
      )}
    />
  );
};

export default EpicImage;