import React, { useEffect, useState } from 'react';

// Simulated data to demonstrate useEffect
const initialEvents = [
    { user: "Sarah", action: "found a match!", time: "2m ago", img: "11" },
    { user: "Alex", action: "went Gold", time: "5m ago", img: "12" },
    { user: "Taylor", action: "upgraded to Platinum", time: "12m ago", img: "13" },
    { user: "Jordan", action: "sent a Super DM", time: "15m ago", img: "14" },
    { user: "Mia", action: "found a match!", time: "18m ago", img: "15" },
];

const SocialTicker: React.FC = () => {
    const [events, setEvents] = useState(initialEvents);

    // UseEffect to simulate real-time updates (Optional enhancement)
    useEffect(() => {
        const interval = setInterval(() => {
            // Logic to rotate events or fetch new ones could go here
            // For now, we just ensure component mounts correctly
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="w-full overflow-hidden py-6 bg-white border-y border-[#f0f2f4]">
            <div className="flex items-center gap-12 whitespace-nowrap animate-marquee">
                {/* Duplicate list for infinite scroll effect */}
                {[...events, ...events].map((evt, idx) => (
                    <div key={`${evt.user}-${idx}`} className="flex items-center gap-3">
                        <div
                            className="h-10 w-10 rounded-full bg-gray-200 bg-cover bg-center"
                            style={{ backgroundImage: `url('http://googleusercontent.com/profile/picture/${evt.img}')` }}
                        ></div>
                        <div className="text-sm">
                            <span className="font-bold text-[#111318]">{evt.user} {evt.action}</span>
                            <span className="text-[#616f89] ml-2">{evt.time}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SocialTicker;
