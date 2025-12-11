import EpicSectionIntro from "@/components/epic/layout/epic.section.intro";
import { useParams } from "react-router-dom";
import useCropView from "../hooks/use.crop.view";
import EpicImage from "@/components/epic/image/epic.image";
import EpicImageUpload from "@/components/epic/image/epic.image.upload";


const CropView = () => {
    const { id } = useParams<{ id: string }>();
    const { crop, uploadImage, fetchCrop } = useCropView(id);

    return (
        <div className="space-y-3">
            <EpicSectionIntro title={crop ? crop.name : "crop view"} description={`Detailed view of the selected crop - ${crop?.id}`} />
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {crop?.images?.map((image, index) => (
                    <EpicImage key={index} src={image} alt={`Crop Image ${index + 1}`} rounded="sm" aspect="square" />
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
            </div>
        </div>
    )
};

export default CropView;