import React from 'react';

const VisualSide: React.FC = () => {
    return (
        <div className="relative flex w-full items-center justify-center overflow-hidden">
            {/* Background Blobs */}
            <div className="absolute top-[-20%] left-[-10%] h-[600px] w-[600px] rounded-full bg-primary/20 blur-[100px]"></div>
            <div className="absolute bottom-[-10%] right-[-10%] h-[500px] w-[500px] rounded-full bg-accent-red/20 blur-[120px]"></div>

            <div className="relative z-10 flex flex-col items-center text-center max-w-md p-8">
                <div className="w-full aspect-square mb-8 animate-in fade-in zoom-in duration-700 relative">
                    <div
                        className="w-full h-full bg-contain bg-center bg-no-repeat drop-shadow-2xl hover:scale-105 transition-transform duration-500 ease-in-out"
                        style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuByj7AY08x5dvZGtaCQS59klC4mb_s6y3dLaBbUPCy5QyZVhVbcZaRq9KHYhasx7G3fn_rMk-g3-6isZDydHJmAKxFatJYWesPLnNmnl6yDncwQ0wIeZA2s2zusB1ILe_sNtV8lL4o-5-1zFWYhyngK4YM4sBPw8G03nwOXOpF3s936BAe3uTMBEwEefaoECHztHRiQsBAIcyBMRrZweN3K5bUGi-zzfcD4uMoF87RBwjLQQsaDzvLq1kvtY1mlGFa8rL0cWw6hxXE')" }}
                    ></div>
                </div>

                <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md p-6 rounded-3xl border border-white/20 dark:border-gray-700 shadow-xl max-w-sm">
                    <div className="flex items-center gap-3 mb-3">
                        <div className="flex -space-x-3">



                            {[22, 23, 24].map((id) => (
                                <img key={id} src={`http://googleusercontent.com/profile/picture/${id}`} alt="User" className="h-10 w-10 rounded-full border-2 border-white dark:border-gray-800 object-cover" />
                            ))}
                        </div>
                        <span className="text-sm font-bold text-gray-700 dark:text-gray-200">+2M Users</span>
                    </div>
                    <h3 className="text-xl font-bold text-[#111318] dark:text-white mb-1">Find your connection</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Join the fastest growing community of Gen Z singles.</p>
                </div>
            </div>
        </div>
    );
};

export default VisualSide;
