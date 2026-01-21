import React from 'react';
import { Link } from 'react-router-dom';

const GalleryGrid: React.FC<{ images: string[] }> = ({ images }) => {
    return (
        <div className="bg-white dark:bg-surface-dark rounded-[2.5rem] p-6 lg:p-8 shadow-3d border border-gray-100 dark:border-gray-700">
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                    <div className="size-10 rounded-full bg-pink-50 dark:bg-pink-900/20 flex items-center justify-center text-pink-500">
                        <span className="material-symbols-outlined">photo_library</span>
                    </div>
                    <h3 className="text-xl font-bold">My Gallery</h3>
                </div>
                <Link to="/photos" className="px-4 py-2 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300 font-bold text-sm transition-colors flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm">add_a_photo</span>
                    Add Photos
                </Link>
            </div>

            {images.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-gray-400">
                    <span className="material-symbols-outlined text-5xl mb-4">photo_library</span>
                    <p className="font-medium">No photos yet</p>
                    <Link to="/photos" className="mt-4 px-4 py-2 bg-primary text-white rounded-full text-sm font-bold hover:bg-blue-600">
                        Add Your First Photo
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[180px]">
                    {/* Featured Image */}
                    <div className="col-span-2 row-span-2 rounded-3xl bg-gray-100 relative group overflow-hidden shadow-sm">
                        <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" style={{ backgroundImage: `url('${images[0]}')` }}></div>
                    </div>
                    {/* Other Images */}
                    {images.slice(1).map((img, i) => (
                        <div key={i} className={`col-span-1 rounded-3xl bg-gray-100 relative group overflow-hidden shadow-sm ${i === 2 ? 'col-span-2' : 'row-span-1'}`}>
                            <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" style={{ backgroundImage: `url('${img}')` }}></div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default GalleryGrid;

