import React from 'react';
import type { AIReview } from '../../hooks/useAIReview';

interface Props {
    review: AIReview | null;
    isLoading: boolean;
    onGenerate: () => void;
    error: string | null;
}

const AIReviewCard: React.FC<Props> = ({ review, isLoading, onGenerate, error }) => {
    return (
        <div className="bg-white dark:bg-surface-dark rounded-[2.5rem] p-6 lg:p-8 shadow-3d border border-gray-100 dark:border-gray-700 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-[50px] pointer-events-none"></div>

            <div className="flex items-center justify-between mb-6 relative z-10">
                <div className="flex items-center gap-3">
                    <div className="size-10 rounded-full bg-purple-50 dark:bg-purple-900/20 flex items-center justify-center text-purple-600">
                        <span className="material-symbols-outlined">auto_awesome</span>
                    </div>
                    <div>
                        <h3 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">AI Profile Review</h3>
                        <p className="text-xs text-gray-500 font-medium">Powered by Gemini</p>
                    </div>
                </div>
                {review && !isLoading && (
                    <button
                        onClick={onGenerate}
                        className="p-2 text-gray-400 hover:text-purple-600 transition-colors"
                        title="Regenerate Review"
                    >
                        <span className="material-symbols-outlined">refresh</span>
                    </button>
                )}
            </div>

            {error && (
                <div className="mb-4 p-3 bg-red-50 text-red-600 text-sm rounded-xl border border-red-100">
                    {error}
                </div>
            )}

            {isLoading ? (
                <div className="flex flex-col items-center justify-center py-10">
                    <div className="relative size-16">
                        <div className="absolute inset-0 rounded-full border-4 border-gray-100"></div>
                        <div className="absolute inset-0 rounded-full border-4 border-purple-500 border-t-transparent animate-spin"></div>
                        <span className="material-symbols-outlined absolute inset-0 flex items-center justify-center text-purple-500 animate-pulse">psychology</span>
                    </div>
                    <p className="mt-4 text-gray-500 font-medium animate-pulse">Analyzing your profile...</p>
                </div>
            ) : !review ? (
                <div className="text-center py-6">
                    <p className="text-gray-500 mb-6">Get personalized styling tips, bio improvements, and photo feedback to boost your matches.</p>
                    <button
                        onClick={onGenerate}
                        className="w-full py-4 rounded-2xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold shadow-lg hover:shadow-xl transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
                    >
                        <span className="material-symbols-outlined">auto_awesome</span>
                        Generate Review
                    </button>
                </div>
            ) : (
                <div className="flex flex-col gap-6 animate-fadeIn">
                    {/* Score */}
                    <div className="flex items-center gap-4 bg-gray-50 dark:bg-gray-800/50 p-4 rounded-2xl border border-gray-100 dark:border-gray-700">
                        <div className="relative size-16 flex-none">
                            <svg className="size-full -rotate-90" viewBox="0 0 36 36">
                                <path className="text-gray-200 dark:text-gray-700" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3" />
                                <path className="text-purple-600" strokeDasharray={`${review.score}, 100`} d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3" />
                            </svg>
                            <div className="absolute inset-0 flex items-center justify-center font-bold text-lg text-purple-700 dark:text-purple-400">
                                {review.score}
                            </div>
                        </div>
                        <div>
                            <h4 className="font-bold text-gray-900 dark:text-white">Profile Score</h4>
                            <p className="text-sm text-gray-500">{review.summary}</p>
                        </div>
                    </div>

                    {/* Tips Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-4 bg-green-50 dark:bg-green-900/10 rounded-2xl border border-green-100 dark:border-green-900/20">
                            <h4 className="font-bold text-green-700 dark:text-green-400 mb-2 flex items-center gap-2">
                                <span className="material-symbols-outlined text-sm">thumb_up</span> Strengths
                            </h4>
                            <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1 list-disc list-inside">
                                {review.strengths.map((s, i) => <li key={i}>{s}</li>)}
                            </ul>
                        </div>
                        <div className="p-4 bg-orange-50 dark:bg-orange-900/10 rounded-2xl border border-orange-100 dark:border-orange-900/20">
                            <h4 className="font-bold text-orange-700 dark:text-orange-400 mb-2 flex items-center gap-2">
                                <span className="material-symbols-outlined text-sm">lightbulb</span> Tips
                            </h4>
                            <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1 list-disc list-inside">
                                {review.tips.map((t, i) => <li key={i}>{t}</li>)}
                            </ul>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AIReviewCard;
