import { showToast } from "@/store/slices/toast.slice";
import { useForm } from "react-hook-form";
import { CropService } from "../services/crop.service";
import { useAppDispatch } from "@/hooks/redux";


const useCropAdd = () => {
    const dispatch = useAppDispatch();
    const { register, handleSubmit, reset, formState: { errors }} = useForm<{ name: string }>({
        defaultValues: { name: "" },
    });

    const handleAddCrop = async (data: { name: string }) => {
       try {
            await CropService.addCrop(data.name);
            dispatch(showToast({type: "success", message: "Crop added successfully"}));
            reset();
       } catch (error: any) {
            dispatch(showToast({type: "error", message: error.message || error}));
       }
    }

    return {
        register,
        handleSubmit,
        errors,
        handleAddCrop
    }
};

export default useCropAdd;