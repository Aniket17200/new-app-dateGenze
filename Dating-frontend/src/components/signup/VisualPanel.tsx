import React from "react";

const VisualPanel: React.FC = () => {
    return (
        <div className="hidden lg:relative lg:flex lg:flex-1 bg-[#f6f6f8] dark:bg-[#151a25] items-center justify-center overflow-hidden rounded-[2.5rem] border border-gray-100 dark:border-gray-800">
            {/* Blobs */}
            <div className="absolute top-[-20%] left-[-10%] h-[600px] w-[600px] rounded-full bg-primary/20 blur-[120px]"></div>
            <div className="absolute bottom-[-10%] right-[-10%] h-[500px] w-[500px] rounded-full bg-accent/20 blur-[130px]"></div>

            <div className="relative z-10 flex flex-col items-center text-center max-w-md p-8">
                <div className="w-full aspect-square mb-6 animate-in fade-in zoom-in duration-700 relative">
                    <div
                        className="w-full h-full bg-contain bg-center bg-no-repeat drop-shadow-2xl hover:scale-105 transition-transform duration-500 ease-in-out"
                        style={{
                            backgroundImage:
                                "url('https://images.unsplash.com/photo-1542596594-649edbc13630?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80')",
                        }}
                    ></div>
                </div>

                <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md p-5 rounded-3xl border border-white/20 dark:border-gray-700 shadow-xl w-full max-w-[320px]">
                    <div className="flex items-center justify-center gap-3 mb-2">
                        <div className="flex -space-x-3">
                            {[22, 23, 24].map((id) => (
                                <img
                                    key={id}
                                    src={`https://randomuser.me/api/portraits/thumb/men/${id}.jpg`}
                                    alt="User Avatar"
                                    className="h-8 w-8 rounded-full border-2 border-white dark:border-gray-800 object-cover"
                                />
                            ))}
                        </div>
                        <span className="text-xs font-bold text-gray-700 dark:text-gray-200">
                            +2M Users
                        </span>
                    </div>
                    <h3 className="text-lg font-bold text-[#111318] dark:text-white">
                        Find your connection
                    </h3>
                </div>
            </div>
        </div>
    );
};

export default VisualPanel;
