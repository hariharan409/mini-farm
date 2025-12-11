import EpicButton from "@/components/epic/button/epic.button";
import EpicSectionIntro from "@/components/epic/layout/epic.section.intro";
import useAppRouter from "@/hooks/use.app.router";


const CropMonitoring = () => {
    const { navigate } = useAppRouter();

    return (
        <div className="space-y-3">
            <EpicSectionIntro title="Crop Monitoring" description="Monitor the health and growth of your crops in real-time." />
        
            <div className="flex flex-col">
                <EpicButton variant="primary" size="md" onClick={() => navigate("/crop-add")} className="self-end">add +</EpicButton>
            </div>
        </div>
    )
};

export default CropMonitoring;