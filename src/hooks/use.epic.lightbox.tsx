import { useState, useCallback } from "react";
import EpicLightbox from "@/components/epic/lightbox/epic.lightbox";

export const useEpicLightbox = () => {
    const [open, setOpen] = useState(false);
    const [slides, setSlides] = useState<{ src: string }[]>([]);
    const [index, setIndex] = useState(0);

    const openLightbox = useCallback((images: string | string[], startIndex: number = 0) => {
        const formatted = Array.isArray(images) ? images.map((img) => ({ src: img })) : [{ src: images }];
        setSlides(formatted);
        setIndex(startIndex);
        setOpen(true);
    },[]);

    const LightboxUI = (
        <EpicLightbox open={open} onClose={() => setOpen(false)} slides={slides} index={index} />
    );

    return {
        openLightbox,
        LightboxUI,
    };
};
