import { useForm } from "react-hook-form";


const useCropAdd = () => {
    const { register, handleSubmit, reset, formState: { errors }} = useForm<{ name: string }>({
        defaultValues: { name: "" },
    });

    const handleAddCrop = async (data: { name: string }) => {
        console.log("Adding crop:", data);

        reset();
    }

    return {
        register,
        handleSubmit,
        errors,
        handleAddCrop
    }
};

export default useCropAdd;