import Lightbox from "yet-another-react-lightbox";
import Zoom from "yet-another-react-lightbox/plugins/zoom";

interface EpicLightboxProps {
  open: boolean;
  onClose: () => void;
  slides: { src: string }[];
  index: number;
}

const EpicLightbox = ({ open, onClose, slides, index }: EpicLightboxProps) => {
  return (
    <Lightbox
      open={open}
      close={onClose}
      index={index}
      slides={slides}
      plugins={[Zoom]}
      animation={{ fade: 300, swipe: 300 }}
      carousel={{ finite: false }}
      zoom={{
        maxZoomPixelRatio: 3,
        zoomInMultiplier: 1.3,
        doubleTapDelay: 250,
        scrollToZoom: true,
        wheelZoomDistanceFactor: 250,
      }}
      controller={{ closeOnBackdropClick: true }}
      render={{
        buttonNext: undefined,
        buttonPrev: undefined,
      }}
    />
  );
};

export default EpicLightbox;
