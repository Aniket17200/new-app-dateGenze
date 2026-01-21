import React, { useRef } from "react";

interface HighlightSlotProps {
    photoUrl: string | null;
    onUpload: (file: File) => void;
}

const HighlightSlot: React.FC<HighlightSlotProps> = ({ photoUrl, onUpload }) => {
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            onUpload(file);
        }
    };

    return (
        <>
            <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                className="hidden"
                accept="image/*"
            />
            <button
                type="button"
                onClick={handleClick}
                className="aspect-square rounded-2xl bg-slate-50 border-2 border-dashed border-slate-200 hover:border-primary hover:bg-primary/5 transition-all flex items-center justify-center text-slate-300 hover:text-primary group overflow-hidden relative"
            >
                {photoUrl ? (
                    <div
                        className="absolute inset-0 bg-cover bg-center"
                        style={{ backgroundImage: `url('${photoUrl}')` }}
                    >
                        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <span className="material-symbols-outlined text-white">edit</span>
                        </div>
                    </div>
                ) : (
                    <span className="material-symbols-outlined text-2xl group-hover:scale-110 transition-transform">
                        add
                    </span>
                )}
            </button>
        </>
    );
};

export default HighlightSlot;
