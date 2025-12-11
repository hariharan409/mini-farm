import EpicSectionIntro from "@/components/epic/layout/epic.section.intro"
import useCropAdd from "@/modules/crops/hooks/use.crop.add"
import EpicInput from "@/components/epic/form/epic.input";
import EpicButton from "@/components/epic/button/epic.button";
import EpicImageUpload from "@/components/epic/image/epic.image.upload";
import { fileToBase64 } from "@/utils/file.to.base64";


const CropAdd = () => {
    const { register, handleSubmit, setValue, handleAddCrop, errors} = useCropAdd();

    return (
        <div className="space-y-3">
            <EpicSectionIntro title="Add New Crop" description="Fill out the form below to add a new crop to your monitoring list." />

            <form onSubmit={handleSubmit(handleAddCrop)} className="space-y-5">
                <div className="grid grid-cols-1 gap-4">
                    <EpicInput 
                        label="Crop Name" 
                        placeholder="Enter crop name" 
                        {...register("name", { required: "Crop name is required" })} 
                        error={errors.name?.message} 
                    />

                    <EpicInput
                        label="Crop Description" 
                        placeholder="Enter crop description" 
                        {...register("description", { required: "Description is required" })}
                        error={errors.description?.message} 
                    />

                    <EpicImageUpload
                        className=" h-64 md:h-80"
                        mode="standalone"
                        label="Crop Thumbnail"
                        onSelect={async (file) => {
                           const base64 = await fileToBase64(file);
                           setValue("thumbnail", base64 as string, { shouldValidate: true });
                        }}
                    />
                </div>  

                <div className="flex justify-end gap-2">
                    <EpicButton type="submit" variant="primary" size="md">Add Crop</EpicButton>
                </div>
            </form>
        </div>
    )
}

export default CropAdd;