import { useEffect, useState } from "react";
import { Crop } from "@/modules/crops/types/crop.type";
import { useAppDispatch } from "@/hooks/redux";
import { showToast } from "@/store/slices/toast.slice";
import { CropService } from "@/modules/crops/services/crop.service";


const useCropList = () => {
    const dispatch = useAppDispatch();
    const [crops, setCrops] = useState<Crop[]>([]);

    const fetchCrops = async () => {
        try {
            const data = await CropService.getCrops();
            setCrops(data);
        } catch (error: any) {
            dispatch(showToast({type: "error", message: error.message || error}));
        }
    };

    useEffect(() => {
        fetchCrops();
    }, []);

    return {
        crops,
    }
};

export default useCropList;