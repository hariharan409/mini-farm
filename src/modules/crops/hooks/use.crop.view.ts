import { useEffect, useState } from "react";
import { Crop } from "@/modules/crops/types/crop.type";
import { useAppDispatch } from "@/hooks/redux";
import { showToast } from "@/store/slices/toast.slice";
import { CropService } from "@/modules/crops/services/crop.service";
import { fileToBase64 } from "@/utils/file.to.base64";


const useCropView = (id?: string) => {
    const dispatch = useAppDispatch();
    const [crop, setCrop] = useState<Crop | null>(null);

    const fetchCrop = async (cropId: string) => {
        try {
            const data = await CropService.getCropById(cropId);
            setCrop(data);
        } catch (error: any) {
            dispatch(showToast({type: "error", message: error.message || error}));
        }
    };

    const uploadImage = async (cropId: string, file: File) => {
        try {
            const base64 = await fileToBase64(file);
            await CropService.updateCropImages(cropId, base64);
        } catch (error: any) {
            dispatch(showToast({type: "error", message: error.message || error}));            
        }
    };

    useEffect(() => {
        if (id) fetchCrop(id);
    }, [id]);

    return {
        crop,
        uploadImage,
        fetchCrop,
    };
};

export default useCropView;