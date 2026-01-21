import React from 'react';

const MissionSection: React.FC = () => {
    return (
        <section className="py-24 bg-[#111318] text-white relative isolate overflow-hidden">
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(45rem_50rem_at_top,theme(colors.primary),black)] opacity-20"></div>

            <div className="max-w-[1280px] mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
                <div className="flex flex-col gap-8">
                    <h2 className="text-4xl md:text-6xl font-black tracking-tight leading-tight">
                        Built for <span className="text-primary">Our Generation</span>,<br />
                        By <span className="text-accent-red">Heartbeat</span>.
                    </h2>
                    <div className="space-y-6 text-lg text-gray-400 font-medium">
                        <p>
                            Gen Z is rewriting the rules of relationships. We value transparency, inclusivity, and emotional intelligence. Traditional dating apps weren't built with these values in mind—so we built one that is.
                        </p>
                        <p>
                            Our mission is to foster a safe digital environment where being yourself is the only requirement. We're here to prove that technology can deepen human connection rather than dilute it.
                        </p>
                    </div>
                    <div className="pt-4">
                        <a className="inline-flex items-center gap-2 text-white font-bold border-b-2 border-accent-red pb-1 hover:text-accent-red transition-colors" href="#">
                            Read Our Community Guidelines
                            <span className="material-symbols-outlined text-sm">arrow_outward</span>
                        </a>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-4 translate-y-8">
                        <div className="rounded-[2rem] overflow-hidden aspect-[3/4] shadow-lg">
                            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCkoRvaZDU5jZlKIAf-aIYC1Vl3RjcrSMpLBDEigLkwmR3OIRqyVpp0ehU972EyfrXp7MOofFW5y-AirBdyCuVG7kZc60sSCauLbsrEciZ0ed8OZxSBSPLUVs5p0Zjz6DL1jR5FT_0QKy8ugEe6aAHObNk9XFgTYuzFG_NvLhIx361A3uvVtP1V3ftfy2OP52GCB_IDMfPxBwFz0YkukPpgBUOnt56MrH1LGwF8DWE1QGvnWCdExmBDFeeMFdeS3Wjsw9iIXfpkst0" alt="Group working" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" />
                        </div>
                        <div className="p-6 rounded-[2rem] bg-surface-dark border border-white/10">
                            <span className="material-symbols-outlined text-primary text-4xl mb-2">diversity_3</span>
                            <p className="font-bold text-white">Diverse Voices</p>
                        </div>
                    </div>
                    <div className="space-y-4">
                        <div className="p-6 rounded-[2rem] bg-surface-dark border border-white/10">
                            <span className="material-symbols-outlined text-accent-red text-4xl mb-2">rocket_launch</span>
                            <p className="font-bold text-white">Innovation First</p>
                        </div>
                        <div className="rounded-[2rem] overflow-hidden aspect-[3/4] shadow-lg">
                            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAmgZk9_XbsbTUMAhDUtkKujc-ryKHrhDB0bKdN886Z2YfvbPrPDnQ9CXGs4APiSldEVSeQcpAKpDUs-ngLebuqZX49M9b-_QkZejg0RhOrvlOFGTVZM5UXShuJNvcx7MVoNXVyiHz7xLzkC9enjWvrg2DT3r0FXwqI5tkY09U_cPJwhOZU5ydRGN-E_LTaQzUrNvKTiion0ibNKMlKPlKnda_xqORLJ1v_s6H71J3ZTBAoDrM1sbi_cNX41MaVbdKxXrA0Jarv9pQ" alt="Friends laughing" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default MissionSection;
