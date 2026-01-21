import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../components/my_profile/Sidebar';
import { usePhotoManager } from '../hooks/usePhotoManager';

const PhotoManagerPage: React.FC = () => {
    const {
        photos,
        isLoading,
        isUploading,
        error,
        uploadPhoto,
        deletePhoto,
        setAsMain,
    } = usePhotoManager();

    const fileInputRef = useRef<HTMLInputElement>(null);
    const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

    const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (!files || files.length === 0) return;

        for (const file of Array.from(files)) {
            // Validate file type
            if (!file.type.startsWith('image/')) {
                alert('Please select image files only');
                continue;
            }

            // Validate file size (max 5MB)
            if (file.size > 5 * 1024 * 1024) {
                alert('Image must be less than 5MB');
                continue;
            }

            const isMain = photos.length === 0; // First photo is main
            await uploadPhoto(file, isMain);
        }

        // Reset input
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const handleDelete = async (photoId: string) => {
        if (photos.length <= 1) {
            alert('You must have at least one photo');
            return;
        }
        const success = await deletePhoto(photoId);
        if (success) {
            setDeleteConfirm(null);
        }
    };

    const handleSetMain = async (photoId: string) => {
        await setAsMain(photoId);
    };

    return (
        <div className="bg-background-light dark:bg-background-dark font-display text-[#111318] dark:text-white h-screen overflow-hidden flex selection:bg-primary/20">
            <Sidebar />

            <main className="flex-1 flex flex-col relative h-full overflow-hidden bg-background-light dark:bg-background-dark">
                {/* Background Blobs */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
                    <div className="absolute -top-[20%] right-[10%] w-[600px] h-[600px] bg-blue-100/40 rounded-full blur-[100px] mix-blend-multiply dark:mix-blend-overlay opacity-70"></div>
                    <div className="absolute top-[40%] -left-[10%] w-[500px] h-[500px] bg-pink-100/40 rounded-full blur-[100px] mix-blend-multiply dark:mix-blend-overlay opacity-60"></div>
                </div>

                {/* Header */}
                <div className="flex flex-col w-full z-10 bg-surface-light/90 dark:bg-surface-dark/90 backdrop-blur-xl border-b border-gray-100 dark:border-gray-800 sticky top-0">
                    <header className="flex items-center justify-between px-6 py-5 lg:px-10">
                        <div className="flex flex-col gap-0.5">
                            <div className="flex items-center gap-3">
                                <Link to="/my-profile" className="p-2 -ml-2 text-gray-600 dark:text-gray-300 hover:text-primary">
                                    <span className="material-symbols-outlined">arrow_back</span>
                                </Link>
                                <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white tracking-tight">Manage Photos</h2>
                            </div>
                            <p className="text-sm text-gray-500 font-medium hidden md:block">Upload, arrange, and set your profile photos</p>
                        </div>
                        <div className="flex items-center gap-4">
                            <button
                                onClick={() => fileInputRef.current?.click()}
                                disabled={isUploading}
                                className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary hover:bg-blue-600 text-white transition-all shadow-button-3d text-sm font-bold disabled:opacity-50"
                            >
                                <span className="material-symbols-outlined text-sm">{isUploading ? 'sync' : 'add_photo_alternate'}</span>
                                {isUploading ? 'Uploading...' : 'Add Photos'}
                            </button>
                        </div>
                    </header>
                </div>

                {/* Hidden file input */}
                <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    multiple
                    className="hidden"
                    onChange={handleFileSelect}
                />

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-6 lg:p-10 relative z-0">
                    <div className="max-w-[1200px] mx-auto pb-20">
                        {isLoading ? (
                            <div className="flex flex-col items-center justify-center py-20">
                                <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent mb-4"></div>
                                <p className="text-gray-500 font-medium">Loading photos...</p>
                            </div>
                        ) : error ? (
                            <div className="flex flex-col items-center justify-center py-20">
                                <span className="material-symbols-outlined text-6xl text-red-400 mb-4">error</span>
                                <p className="text-lg font-medium text-red-500">{error}</p>
                            </div>
                        ) : photos.length === 0 ? (
                            <div className="flex flex-col items-center justify-center py-20">
                                <div className="size-24 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center mb-4">
                                    <span className="material-symbols-outlined text-4xl text-gray-400">add_photo_alternate</span>
                                </div>
                                <h3 className="text-xl font-bold mb-2">No photos yet</h3>
                                <p className="text-gray-500 mb-4">Add your first photo to show others who you are!</p>
                                <button
                                    onClick={() => fileInputRef.current?.click()}
                                    className="px-6 py-3 bg-primary text-white rounded-full font-bold hover:bg-blue-600 transition-colors"
                                >
                                    Upload Your First Photo
                                </button>
                            </div>
                        ) : (
                            <>
                                <div className="mb-6">
                                    <p className="text-sm text-gray-500">
                                        <span className="font-bold text-gray-700 dark:text-gray-300">{photos.length} photo{photos.length !== 1 ? 's' : ''}</span>
                                        {' · '}Your first photo is your profile picture
                                    </p>
                                </div>

                                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                                    {photos.map((photo, index) => (
                                        <div
                                            key={photo.id}
                                            className={`relative group aspect-[4/5] rounded-2xl overflow-hidden bg-gray-100 dark:bg-gray-800 ${photo.isMain ? 'ring-4 ring-primary ring-offset-2' : ''
                                                }`}
                                        >
                                            <img
                                                src={photo.photoUrl}
                                                alt={`Photo ${index + 1}`}
                                                className="w-full h-full object-cover"
                                            />

                                            {/* Main badge */}
                                            {photo.isMain && (
                                                <div className="absolute top-3 left-3">
                                                    <span className="px-2 py-1 bg-primary text-white text-xs font-bold rounded-full">
                                                        Main
                                                    </span>
                                                </div>
                                            )}

                                            {/* Overlay with actions */}
                                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
                                                {!photo.isMain && (
                                                    <button
                                                        onClick={() => handleSetMain(photo.id)}
                                                        className="size-10 rounded-full bg-white/90 text-gray-700 flex items-center justify-center hover:bg-white transition-colors"
                                                        title="Set as main photo"
                                                    >
                                                        <span className="material-symbols-outlined text-lg">star</span>
                                                    </button>
                                                )}
                                                <button
                                                    onClick={() => setDeleteConfirm(photo.id)}
                                                    className="size-10 rounded-full bg-red-500/90 text-white flex items-center justify-center hover:bg-red-600 transition-colors"
                                                    title="Delete photo"
                                                >
                                                    <span className="material-symbols-outlined text-lg">delete</span>
                                                </button>
                                            </div>

                                            {/* Delete confirmation */}
                                            {deleteConfirm === photo.id && (
                                                <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center p-4">
                                                    <p className="text-white font-bold text-center mb-4">Delete this photo?</p>
                                                    <div className="flex gap-2">
                                                        <button
                                                            onClick={() => setDeleteConfirm(null)}
                                                            className="px-4 py-2 bg-gray-500 text-white rounded-full font-bold text-sm"
                                                        >
                                                            Cancel
                                                        </button>
                                                        <button
                                                            onClick={() => handleDelete(photo.id)}
                                                            className="px-4 py-2 bg-red-500 text-white rounded-full font-bold text-sm"
                                                        >
                                                            Delete
                                                        </button>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    ))}

                                    {/* Add more button */}
                                    <button
                                        onClick={() => fileInputRef.current?.click()}
                                        disabled={isUploading}
                                        className="aspect-[4/5] rounded-2xl border-2 border-dashed border-gray-300 dark:border-gray-600 flex flex-col items-center justify-center gap-2 hover:border-primary hover:bg-primary/5 transition-colors disabled:opacity-50"
                                    >
                                        <span className="material-symbols-outlined text-3xl text-gray-400">add</span>
                                        <span className="text-sm font-bold text-gray-400">Add Photo</span>
                                    </button>
                                </div>

                                <div className="mt-8 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
                                    <p className="text-sm text-gray-500">
                                        <span className="material-symbols-outlined text-sm align-middle mr-1">info</span>
                                        <strong>Tip:</strong> Photos should be clear, well-lit, and show your face. Maximum file size: 5MB.
                                    </p>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default PhotoManagerPage;
