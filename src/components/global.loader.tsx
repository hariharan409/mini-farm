import { useAppSelector } from "@/hooks/redux";

const GlobalLoader = () => {
    const { isLoading, message } = useAppSelector((state) => state.globalLoader);

    if (!isLoading) return null;

    return (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-gray-300 bg-opacity-50">
            <div className="p-4 rounded-lg flex gap-3 text-center">
                <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-400 border-t-transparent"></div>
            </div>
        </div>
    );
};

export default GlobalLoader;
