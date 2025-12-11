import EpicSectionIntro from "@/components/epic/layout/epic.section.intro"
import useCropAdd from "@/modules/crops/hooks/use.crop.add"
import EpicInput from "@/components/epic/form/epic.input";
import EpicButton from "@/components/epic/button/epic.button";


const CropAdd = () => {
    const { register, handleSubmit, handleAddCrop, errors} = useCropAdd();

    return (
        <div className="space-y-3">
            <EpicSectionIntro title="Add New Crop" description="Fill out the form below to add a new crop to your monitoring list." />

            <form onSubmit={handleSubmit(handleAddCrop)} className="space-y-5">
                <EpicInput 
                    label="Crop Name" 
                    placeholder="Enter crop name" 
                    {...register("name", { required: "Crop name is required" })} 
                    error={errors.name?.message} 
                />

                <div className="flex justify-end gap-2">
                    <EpicButton type="submit" variant="primary" size="md">Add Crop</EpicButton>
                </div>
            </form>
        </div>
    )
}

export default CropAdd;