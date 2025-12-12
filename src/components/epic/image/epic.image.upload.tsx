import { useRef, useState, useCallback } from "react";
import EpicImage from "@/components/epic/image/epic.image";
import { cn } from "@/lib/utils";
import { Image as ImageIcon } from "lucide-react";
import EpicHeading from "@/components/epic/text/epic.heading";
import EpicMuted from "../text/epic.muted";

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
    const [dragActive, setDragActive] = useState(false);

    // ---- Handle File Selection ----
    const handleFile = useCallback(
        async (file: File) => {
            if (!file) return;
            if (mode === "standalone") {
                setLocalPreview(URL.createObjectURL(file));
            };
            await onSelect(file);
        },
        [mode, onSelect]
    );

    const handleSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) handleFile(file);
    };

    // Trigger native picker
    const triggerPicker = () => inputRef.current?.click();

    // ---- Drag & Drop ----
    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setDragActive(true);
    };

    const handleDragLeave = () => setDragActive(false);

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setDragActive(false);
        const file = e.dataTransfer.files?.[0];
        if (file) handleFile(file);
    };

    return (
        <div className={cn("flex flex-col gap-3", className)}>
            {mode === "standalone" && (
                <EpicHeading level={5} className="font-medium">
                    {label}
                </EpicHeading>
            )}

            {/* Hidden file input */}
            <input
                ref={inputRef}
                type="file"
                accept={accept}
                className="hidden"
                onChange={handleSelect}
            />

            {/* Upload Container */}
            <div
                className={cn(
                    "w-full overflow-hidden rounded-lg border border-border transition-all cursor-pointer",
                    dragActive && "border-primary bg-primary/10 scale-[1.01] shadow-md text-foreground",
                    mode === "tile" && "h-full"
                )}
                onMouseDown={(e) => {
                    e.preventDefault();
                    triggerPicker();
                }}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
            >
                {/* Standalone → show preview */}
                {mode === "standalone" && localPreview ? (
                    <EpicImage
                        src={localPreview}
                        rounded="md"
                        aspect="square"
                        className="transition-all"
                    />
                ) : (
                    <div className="h-full min-h-40 bg-muted flex flex-col items-center justify-center transition-all">
                        <ImageIcon className="w-8 h-8 text-muted-foreground" />
                        <EpicMuted className="mt-2 text-center">
                            Click or drag and drop to upload an image
                        </EpicMuted>
                    </div>
                )}
            </div>
        </div>
    );
};

export default EpicImageUpload;
