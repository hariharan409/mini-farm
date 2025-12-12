import EpicSectionIntro from "@/components/epic/layout/epic.section.intro";
import { useParams } from "react-router-dom";
import useCropView from "../hooks/use.crop.view";
import EpicImage from "@/components/epic/image/epic.image";
import EpicImageUpload from "@/components/epic/image/epic.image.upload";
import { useEpicLightbox } from "@/hooks/use.epic.lightbox";


const CropView = () => {
    const { id } = useParams<{ id: string }>();
    const { crop, uploadImage, fetchCrop } = useCropView(id);
    const { openLightbox, LightboxUI } = useEpicLightbox();

    return (
        <div className="space-y-3">
            <EpicSectionIntro title={crop ? crop.name : "crop view"} description={`Detailed view of the selected crop - ${crop?.id}`} />
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {crop?.images?.map((image, index) => (
                    <div onClick={() => openLightbox(crop.images!, index)} key={index} className="cursor-pointer overflow-hidden">
                        <EpicImage src={image} alt={`Crop Image ${index + 1}`} rounded="sm" aspect="square" />
                    </div>
                ))}

                <EpicImageUpload
                    className="aspect-square"
                    mode="tile"
                    onSelect={async (file) => {
                        if(!id) return;
                        await uploadImage(id, file);
                        await fetchCrop(id);
                    }}
                />

                {LightboxUI}
            </div>
        </div>
    )
};

export default CropView;