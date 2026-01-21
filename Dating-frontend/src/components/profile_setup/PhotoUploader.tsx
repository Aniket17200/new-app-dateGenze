import React, { useRef } from "react";

interface PhotoUploaderProps {
    photoUrl: string | null;
    onUpload: (file: File) => void;
}

const PhotoUploader: React.FC<PhotoUploaderProps> = ({ photoUrl, onUpload }) => {
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleContainerClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            onUpload(file);
        }
    };

    return (
        <div className="bg-white rounded-3xl p-6 shadow-card border border-slate-100 relative group">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary">auto_awesome</span>
                    Main Character Energy
                </h3>
                <span className="bg-primary/10 text-primary text-xs font-bold px-3 py-1 rounded-full">
                    Required
                </span>
            </div>

            {/* Hidden File Input */}
            <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                className="hidden"
                accept="image/*"
            />

            <div
                onClick={handleContainerClick}
                className="relative w-full aspect-[4/5] bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200 hover:border-primary hover:bg-primary/5 transition-all cursor-pointer flex flex-col items-center justify-center group/upload overflow-hidden"
            >
                {photoUrl ? (
                    <>
                        <div
                            className="absolute inset-0 bg-cover bg-center"
                            style={{ backgroundImage: `url('${photoUrl}')` }}
                        ></div>
                        <button
                            className="absolute bottom-4 right-4 bg-white text-slate-900 p-2 rounded-full shadow-lg hover:scale-110 transition-all z-10"
                            type="button"
                            onClick={(e) => {
                                e.stopPropagation(); // Prevent re-triggering container click immediately (though file input click handles it)
                                handleContainerClick();
                            }}
                        >
                            <span className="material-symbols-outlined text-sm">edit</span>
                        </button>
                    </>
                ) : (
                    <div className="flex flex-col items-center gap-3 text-slate-400 group-hover/upload:text-primary transition-colors">
                        <div className="size-16 rounded-full bg-white shadow-md flex items-center justify-center">
                            <span className="material-symbols-outlined text-3xl">add_a_photo</span>
                        </div>
                        <span className="font-bold text-sm">Upload Cover Photo</span>
                    </div>
                )}
            </div>
            <p className="mt-3 text-xs text-slate-400 text-center">
                Make sure your face is clearly visible. No sunglasses!
            </p>
        </div>
    );
};

export default PhotoUploader;
