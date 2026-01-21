import React from 'react';

const Reviews: React.FC = () => {
    const reviews = [
        {
            name: "Alex M.",
            img: "5",
            stars: 5,
            text: "Finally a dating app that doesn't feel like a chore. The vibe is unmatched! Found my player 2 in less than a week.",
            likes: 124,
            time: "2 days ago"
        },
        {
            name: "Jordan K.",
            img: "6",
            stars: 5,
            text: "The 3D aesthetic is so clean. It feels more like a social game than a dating app. The interest tags are actually useful.",
            likes: 89,
            time: "1 week ago"
        },
        {
            name: "Taylor S.",
            img: "7",
            stars: 4,
            text: "Met someone who actually likes the same weird indie bands as me. 10/10 would recommend.",
            likes: 45,
            time: "3 days ago"
        }
    ];

    return (
        <section className="py-20 bg-background-light overflow-hidden">
            <div className="px-4 md:px-10 max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                    <div>
                        <h2 className="text-3xl font-black mb-2">The Tea ☕️</h2>
                        <p className="text-gray-600">See what the community is saying.</p>
                    </div>
                    <div className="flex gap-2">
                        <button className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center bg-white hover:bg-gray-50 transition-colors">
                            <span className="material-symbols-outlined">arrow_back</span>
                        </button>
                        <button className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center hover:bg-blue-700 transition-colors shadow-lg">
                            <span className="material-symbols-outlined">arrow_forward</span>
                        </button>
                    </div>
                </div>

                <div className="flex gap-6 overflow-x-auto pb-8 snap-x no-scrollbar">
                    {reviews.map((review, index) => (
                        <div key={index} className="min-w-[300px] md:min-w-[360px] bg-white p-6 rounded-2xl shadow-sm border border-gray-100 snap-center">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-12 h-12 rounded-full bg-cover bg-center" style={{ backgroundImage: `url('http://googleusercontent.com/profile/picture/${review.img}')` }}></div>
                                <div>
                                    <p className="font-bold text-[#111318]">{review.name}</p>
                                    <div className="flex text-yellow-400 text-sm">
                                        {[...Array(5)].map((_, i) => (
                                            <span key={i} className={`material-symbols-outlined text-base ${i < review.stars ? 'font-variation-FILL' : 'text-gray-300'}`}>star</span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                            <p className="text-gray-700 mb-4">"{review.text}"</p>
                            <div className="flex items-center gap-4 text-gray-400 text-sm">
                                <button className="flex items-center gap-1 hover:text-primary transition-colors">
                                    <span className="material-symbols-outlined text-lg">thumb_up</span> {review.likes}
                                </button>
                                <span className="text-gray-300">|</span>
                                <span>{review.time}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Reviews;
