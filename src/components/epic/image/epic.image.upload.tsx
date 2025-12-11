import { useRef, useState } from "react";
import EpicButton from "@/components/epic/button/epic.button";
import EpicImage from "@/components/epic/image/epic.image";
import { cn } from "@/lib/utils";
import { Loader2, Upload } from "lucide-react";

interface EpicImageUploadProps {
    label?: string;
    onSelect: (file: File) => Promise<void> | void;
    preview?: string | null;
    className?: string;
    accept?: string;
    mode?: "standalone" | "tile";
}

const EpicImageUpload = ({
    label = "Upload Image",
    onSelect,
    preview = null,
    className,
    accept = "image/*",
    mode = "standalone",
}: EpicImageUploadProps) => {

    const inputRef = useRef<HTMLInputElement | null>(null);
    const [localPreview, setLocalPreview] = useState<string | null>(preview);
    const [loading, setLoading] = useState(false);

    const handleSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        // Only generate preview in standalone mode
        if (mode === "standalone") {
            setLocalPreview(URL.createObjectURL(file));
        }

        setLoading(true);

        try {
            await onSelect(file);
        } finally {
            setLoading(false);
        }
    };

    const triggerPicker = () => inputRef.current?.click();

    return (
        <div className={cn("flex flex-col gap-3", className)}>

            {/* Hidden input */}
            <input
                ref={inputRef}
                type="file"
                accept={accept}
                className="hidden"
                onChange={handleSelect}
            />

            {/* Upload box */}
            <div
                className={cn(
                    "w-full overflow-hidden rounded-lg border border-border cursor-pointer",
                    mode === "tile" && "h-full"
                )}
                onMouseDown={(e) => {
                    e.preventDefault();
                    triggerPicker();
                }}
            >
                {/* Standalone → Show preview */}
                {mode === "standalone" && localPreview ? (
                    <EpicImage
                        src={localPreview}
                        rounded="md"
                        aspect="square"
                        className="transition-all"
                    />
                ) : (
                    // Tile mode or no preview
                    <div className="h-full min-h-40 bg-muted flex flex-col items-center justify-center">
                        <Upload className="w-8 h-8 text-muted-foreground" />
                        {mode === "standalone" && (
                            <p className="text-sm text-muted-foreground mt-1 capitalize">
                                click to upload
                            </p>
                        )}
                    </div>
                )}
            </div>

            {/* Only standalone shows button */}
            {mode === "standalone" && (
                <EpicButton
                    variant="primary"
                    size="md"
                    onClick={triggerPicker}
                    className="w-fit"
                >
                    {loading ? (
                        <div className="flex items-center gap-2">
                            <Loader2 className="w-5 h-5 animate-spin" />
                            Uploading...
                        </div>
                    ) : (
                        label
                    )}
                </EpicButton>
            )}
        </div>
    );
};

export default EpicImageUpload;