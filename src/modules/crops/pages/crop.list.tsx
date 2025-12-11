import EpicButton from "@/components/epic/button/epic.button";
import EpicSectionIntro from "@/components/epic/layout/epic.section.intro";
import useAppRouter from "@/hooks/use.app.router";
import useCropList from "../hooks/use.crop.list";
import EpicCard from "@/components/epic/card/epic.card";
import EpicHeading from "@/components/epic/text/epic.heading";
import EpicMuted from "@/components/epic/text/epic.muted";


const CropList = () => {
    const { navigate } = useAppRouter();
    const { crops } = useCropList();

    return (
        <div className="space-y-3">
            <EpicSectionIntro title="Crop List" description="Manage your crops here. You can add new, edit, or remove crops as needed." />
        
            <div className="flex flex-col">
                <EpicButton variant="primary" size="md" onClick={() => navigate("/crop-add")} className="self-end">add +</EpicButton>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {crops.map(crop => (
                    <EpicCard variant="soft" padding="sm" rounded="md" key={crop.id} onClick={() => navigate(`/crop/${crop.id}`)} className="cursor-pointer">
                        <EpicHeading level={4} className="mb-2">{crop.name}</EpicHeading>
                        <EpicHeading level={5} className="text-gray-600">{crop.images?.length} images are associated</EpicHeading>
                        <EpicMuted className="text-xs">Created At: {crop.created_at instanceof Date ? crop.created_at.toLocaleDateString() : "N/A"}</EpicMuted>   
                    </EpicCard>
                ))}
                </div>
        </div>
    )
};

export default CropList;