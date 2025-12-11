import { showToast } from "@/store/slices/toast.slice";
import { useForm } from "react-hook-form";
import { CropService } from "../services/crop.service";
import { useAppDispatch } from "@/hooks/redux";
import { Crop } from "../types/crop.type";
import useAppRouter from "@/hooks/use.app.router";


const useCropAdd = () => {
    const { navigate } = useAppRouter();
    const dispatch = useAppDispatch();
    const { register, handleSubmit, reset, setValue, formState: { errors }} = useForm<Crop>({
        defaultValues: { name: "", thumbnail: "", description: "" }
    });

    const handleAddCrop = async (data: Crop) => {
       try {
            await CropService.addCrop({
                name: data.name,
                thumbnail: data.thumbnail,
                description: data.description
            });
            dispatch(showToast({type: "success", message: "Crop added successfully"}));
            reset();
            navigate("/crop-list");
       } catch (error: any) {
            dispatch(showToast({type: "error", message: error.message || error}));
       }
    }

    return {
        register,
        handleSubmit,
        setValue,
        errors,
        handleAddCrop
    }
};

export default useCropAdd;