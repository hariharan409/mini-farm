import { useEffect, useRef } from "react";
import { pageNotFoundAnimation } from "@/assets";
import Lottie, { LottieRefCurrentProps } from "lottie-react";

interface LottieProps {
  className?: string;
}
export const LottiePageNotFound: React.FC<{className?: string}> = ({ className }) => {
  const lottieRef = useRef<LottieRefCurrentProps>(null);

  useEffect(() => {
    lottieRef.current?.setSpeed(0.7); // Set the animation speed
  }, []);

  return (
    <div className={className}>
      <Lottie lottieRef={lottieRef} animationData={pageNotFoundAnimation} autoPlay loop/>
    </div>
  );
}