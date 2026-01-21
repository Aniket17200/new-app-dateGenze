

const Features: React.FC = () => {
    const features = [
        {
            icon: "verified_user",
            colorClass: "bg-blue-100 text-primary",
            title: "Verified Vibes Only",
            desc: "Our anti-catfish tech keeps it real. No bots, no fakes, just genuine people looking for connection."
        },
        {
            icon: "stadia_controller",
            colorClass: "bg-red-100 text-accent",
            title: "Interest-First Matching",
            desc: "Connect over music, gaming, and aesthetics. We prioritize what you love over just how you look."
        },
        {
            icon: "handshake",
            colorClass: "bg-purple-100 text-purple-600",
            title: "No Ghosting Zone",
            desc: "Respectful community guidelines and smart prompts that keep the conversation flowing naturally."
        }
    ];

    return (
        <section className="py-20 bg-white relative">
            <div className="px-4 md:px-10 max-w-7xl mx-auto">
                <div className="text-center mb-16 max-w-3xl mx-auto">
                    <h2 className="text-3xl md:text-5xl font-black mb-6 tracking-tight">Why We <span className="text-primary">Hit Different</span></h2>
                    <p className="text-lg text-gray-600">Experience dating designed for the modern age. We've ditched the superficial swiping for features that actually matter.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <div key={index} className="group p-8 rounded-2xl bg-background-light hover:bg-white border border-transparent hover:border-gray-100 hover:shadow-soft transition-all duration-300">
                            <div className={`w-16 h-16 rounded-2xl ${feature.colorClass} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                                <span className="material-symbols-outlined text-4xl">{feature.icon}</span>
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-[#111318]">{feature.title}</h3>
                            <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
