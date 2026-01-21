import { useState, useEffect } from 'react';
import Sidebar from '../components/blind_date/Sidebar';
import { useAuth, apiCall } from '../context/AuthContext';

interface BlindDateMatch {
    id: string;
    status: string;
    scheduled_date: string;
    scheduled_time: string;
    venue_name: string;
    venue_address: string;
    ai_compatibility_score: number;
    ai_match_reasons: string[];
    user_confirmed: boolean;
    partner_confirmed: boolean;
    profiles_revealed: boolean;
}

interface Partner {
    id: string;
    name: string;
    full_name?: string;
    age?: number;
    gender?: string;
    city?: string;
    bio?: string;
    avatar?: string;
    phone?: string;
}

const BlindDatePage = () => {
    const { getUserId } = useAuth();
    const [loading, setLoading] = useState(true);
    const [hasMatch, setHasMatch] = useState(false);
    const [match, setMatch] = useState<BlindDateMatch | null>(null);
    const [partner, setPartner] = useState<Partner | null>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        fetchBlindDateMatch();
    }, []);

    const fetchBlindDateMatch = async () => {
        const userId = getUserId();
        if (!userId) {
            setError('Please log in to view your blind date');
            setLoading(false);
            return;
        }

        try {
            setLoading(true);
            const res = await apiCall(`/blind-date/match?user_id=${userId}`, { method: 'GET' });
            const data = await res.json();

            if (data.has_match) {
                setHasMatch(true);
                setMatch(data.match);
                setPartner(data.partner);
            } else {
                setHasMatch(false);
            }
        } catch (err) {
            console.error('[BlindDate] Error:', err);
            setError('Failed to load blind date information');
        } finally {
            setLoading(false);
        }
    };

    const formatDate = (dateStr: string) => {
        if (!dateStr) return '';
        const date = new Date(dateStr);
        return date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
    };

    const formatTime = (timeStr: string) => {
        if (!timeStr) return '';
        const [hours, minutes] = timeStr.split(':');
        const date = new Date();
        date.setHours(parseInt(hours), parseInt(minutes));
        return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
    };

    return (
        <div className="bg-background-light dark:bg-background-dark font-display text-[#111318] dark:text-white h-screen overflow-hidden flex selection:bg-primary/20">
            <Sidebar />

            <main className="flex-1 flex flex-col relative h-full overflow-hidden bg-background-light dark:bg-background-dark">
                {/* Background Animation */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
                    <div className="absolute -top-[20%] right-[10%] w-[600px] h-[600px] bg-pink-100/40 rounded-full blur-[100px] mix-blend-multiply dark:mix-blend-overlay opacity-70 animate-pulse" style={{ animationDuration: '4s' }}></div>
                    <div className="absolute top-[40%] -left-[10%] w-[500px] h-[500px] bg-purple-100/40 rounded-full blur-[100px] mix-blend-multiply dark:mix-blend-overlay opacity-60 animate-pulse" style={{ animationDuration: '6s' }}></div>
                </div>

                {/* Header */}
                <div className="flex flex-col w-full z-10 bg-surface-light/90 dark:bg-surface-dark/90 backdrop-blur-xl border-b border-gray-100 dark:border-gray-800 sticky top-0">
                    <header className="flex items-center justify-between px-6 py-5 lg:px-10">
                        <div className="flex flex-col gap-0.5">
                            <div className="flex items-center gap-3">
                                <button className="xl:hidden p-2 -ml-2 text-gray-600 dark:text-gray-300">
                                    <span className="material-symbols-outlined">menu</span>
                                </button>
                                <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white tracking-tight">Blind Date</h2>
                                <span className="bg-gradient-to-r from-pink-500 to-purple-500 text-white text-[10px] font-bold px-2.5 py-1 rounded-lg uppercase tracking-wide shadow-sm flex items-center gap-1">
                                    <span className="material-symbols-outlined text-[12px]" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
                                    AI Match
                                </span>
                            </div>
                            <p className="text-sm text-gray-500 font-medium hidden md:block">Your AI-arranged blind date</p>
                        </div>
                    </header>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-6 lg:p-10 relative z-0">
                    <div className="max-w-4xl mx-auto">
                        {loading ? (
                            <div className="flex items-center justify-center h-64">
                                <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                            </div>
                        ) : error ? (
                            <div className="bg-red-50 dark:bg-red-900/20 rounded-3xl p-8 text-center">
                                <span className="material-symbols-outlined text-4xl text-red-500 mb-4">error</span>
                                <p className="text-red-600 dark:text-red-400 font-medium">{error}</p>
                            </div>
                        ) : !hasMatch ? (
                            /* No Match Yet - Show Waiting State */
                            <div className="bg-white dark:bg-surface-dark rounded-[2.5rem] p-12 shadow-3d border border-gray-100 dark:border-gray-700 text-center">
                                <div className="size-24 bg-gradient-to-br from-pink-100 to-purple-100 dark:from-pink-900/30 dark:to-purple-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <span className="material-symbols-outlined text-5xl text-pink-500" style={{ fontVariationSettings: "'FILL' 1" }}>visibility_off</span>
                                </div>
                                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">No Blind Date Yet</h3>
                                <p className="text-gray-500 dark:text-gray-400 max-w-md mx-auto mb-8">
                                    Our AI is working on finding your perfect match based on your preferences and compatibility scores.
                                </p>
                                <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-6 max-w-sm mx-auto">
                                    <p className="text-sm text-gray-600 dark:text-gray-300 font-medium">
                                        <span className="material-symbols-outlined text-lg align-middle mr-2 text-primary">hourglass_top</span>
                                        Keep swiping and your blind date will be arranged soon!
                                    </p>
                                </div>
                            </div>
                        ) : (
                            /* Has Match - Show Blind Date Details */
                            <div className="space-y-6">
                                {/* Match Banner */}
                                <div className="bg-gradient-to-br from-pink-500 via-purple-500 to-indigo-600 rounded-[2.5rem] p-8 text-white shadow-3d relative overflow-hidden">
                                    <div className="absolute inset-0 opacity-10">
                                        <div className="absolute top-4 right-4 size-32 border-4 border-white rounded-full"></div>
                                        <div className="absolute bottom-4 left-4 size-24 border-4 border-white rounded-full"></div>
                                    </div>
                                    <div className="relative z-10">
                                        <div className="flex items-center gap-2 mb-4">
                                            <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
                                            <span className="text-lg font-bold">It's a Match!</span>
                                        </div>
                                        <h2 className="text-3xl font-extrabold mb-2">You've Been Matched</h2>
                                        <p className="text-white/80">Your AI-arranged blind date is ready. Get excited!</p>
                                        {match?.ai_compatibility_score && (
                                            <div className="mt-4 flex items-center gap-3">
                                                <div className="bg-white/20 px-4 py-2 rounded-xl">
                                                    <span className="text-2xl font-black">{Math.round(match.ai_compatibility_score)}%</span>
                                                    <span className="text-sm ml-1 opacity-80">Match</span>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                    {/* Partner Card */}
                                    <div className="bg-white dark:bg-surface-dark rounded-[2rem] p-8 shadow-3d border border-gray-100 dark:border-gray-700">
                                        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                                            <span className="material-symbols-outlined text-pink-500">person</span>
                                            Your Date
                                        </h3>
                                        <div className="flex flex-col items-center text-center">
                                            <div
                                                className="size-32 rounded-full bg-gray-200 bg-cover bg-center mb-4 border-4 border-white shadow-lg flex items-center justify-center"
                                                style={{ backgroundImage: partner?.avatar ? `url("${partner.avatar}")` : 'none' }}
                                            >
                                                {!partner?.avatar && (
                                                    <span className="material-symbols-outlined text-5xl text-gray-400">person</span>
                                                )}
                                            </div>
                                            <h4 className="text-xl font-bold text-gray-900 dark:text-white">
                                                {partner?.name || partner?.full_name || 'Your Match'}
                                            </h4>
                                            {partner?.age && partner?.city && (
                                                <p className="text-gray-500 dark:text-gray-400 mt-1">
                                                    {partner.age} • {partner.city}
                                                </p>
                                            )}
                                            {partner?.bio && (
                                                <p className="text-sm text-gray-600 dark:text-gray-300 mt-4 leading-relaxed">
                                                    {partner.bio}
                                                </p>
                                            )}

                                            {/* Phone - Only if revealed */}
                                            {match?.profiles_revealed && partner?.phone && (
                                                <div className="mt-6 bg-green-50 dark:bg-green-900/20 rounded-xl p-4 w-full">
                                                    <div className="flex items-center justify-center gap-2">
                                                        <span className="material-symbols-outlined text-green-600">phone</span>
                                                        <span className="font-bold text-green-700 dark:text-green-400">{partner.phone}</span>
                                                    </div>
                                                    <p className="text-xs text-green-600 mt-1">Contact to coordinate!</p>
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {/* Date Details Card */}
                                    <div className="bg-white dark:bg-surface-dark rounded-[2rem] p-8 shadow-3d border border-gray-100 dark:border-gray-700">
                                        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                                            <span className="material-symbols-outlined text-purple-500">event</span>
                                            Date Details
                                        </h3>

                                        <div className="space-y-6">
                                            {/* Date & Time */}
                                            <div className="flex items-start gap-4">
                                                <div className="size-12 rounded-xl bg-purple-50 dark:bg-purple-900/30 flex items-center justify-center text-purple-500 shrink-0">
                                                    <span className="material-symbols-outlined">calendar_today</span>
                                                </div>
                                                <div>
                                                    <p className="font-bold text-gray-900 dark:text-white">
                                                        {formatDate(match?.scheduled_date || '')}
                                                    </p>
                                                    <p className="text-gray-500">{formatTime(match?.scheduled_time || '')}</p>
                                                </div>
                                            </div>

                                            {/* Location */}
                                            <div className="flex items-start gap-4">
                                                <div className="size-12 rounded-xl bg-pink-50 dark:bg-pink-900/30 flex items-center justify-center text-pink-500 shrink-0">
                                                    <span className="material-symbols-outlined">location_on</span>
                                                </div>
                                                <div>
                                                    <p className="font-bold text-gray-900 dark:text-white">
                                                        {match?.venue_name || 'Location TBD'}
                                                    </p>
                                                    <p className="text-gray-500 text-sm">{match?.venue_address}</p>
                                                </div>
                                            </div>

                                            {/* Status */}
                                            <div className="mt-6 pt-6 border-t border-gray-100 dark:border-gray-700">
                                                <div className="flex items-center justify-between mb-2">
                                                    <span className="text-sm text-gray-500">Your Confirmation</span>
                                                    {match?.user_confirmed ? (
                                                        <span className="flex items-center gap-1 text-green-600 font-bold text-sm">
                                                            <span className="material-symbols-outlined text-base">check_circle</span>
                                                            Confirmed
                                                        </span>
                                                    ) : (
                                                        <span className="text-yellow-600 font-medium text-sm">Pending</span>
                                                    )}
                                                </div>
                                                <div className="flex items-center justify-between">
                                                    <span className="text-sm text-gray-500">Partner's Confirmation</span>
                                                    {match?.partner_confirmed ? (
                                                        <span className="flex items-center gap-1 text-green-600 font-bold text-sm">
                                                            <span className="material-symbols-outlined text-base">check_circle</span>
                                                            Confirmed
                                                        </span>
                                                    ) : (
                                                        <span className="text-yellow-600 font-medium text-sm">Pending</span>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* AI Match Reasons */}
                                {match?.ai_match_reasons && match.ai_match_reasons.length > 0 && (
                                    <div className="bg-white dark:bg-surface-dark rounded-[2rem] p-8 shadow-3d border border-gray-100 dark:border-gray-700">
                                        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                                            <span className="material-symbols-outlined text-indigo-500">auto_awesome</span>
                                            Why You're Matched
                                        </h3>
                                        <div className="flex flex-wrap gap-3">
                                            {match.ai_match_reasons.map((reason, idx) => (
                                                <span
                                                    key={idx}
                                                    className="px-4 py-2 bg-gradient-to-r from-purple-50 to-indigo-50 dark:from-purple-900/20 dark:to-indigo-900/20 text-purple-700 dark:text-purple-300 rounded-full text-sm font-medium"
                                                >
                                                    {reason}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Tips Section */}
                                <div className="bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 rounded-[2rem] p-8 border border-yellow-100 dark:border-yellow-800/30">
                                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                                        <span className="material-symbols-outlined text-yellow-500">tips_and_updates</span>
                                        Tips for Your Date
                                    </h3>
                                    <ul className="space-y-3 text-gray-700 dark:text-gray-300">
                                        <li className="flex items-start gap-3">
                                            <span className="material-symbols-outlined text-yellow-500 mt-0.5 text-lg">schedule</span>
                                            <span>Arrive 5-10 minutes early to get settled</span>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <span className="material-symbols-outlined text-yellow-500 mt-0.5 text-lg">checkbook</span>
                                            <span>Keep the conversation light and fun</span>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <span className="material-symbols-outlined text-yellow-500 mt-0.5 text-lg">phone_enabled</span>
                                            <span>Exchange numbers to coordinate meeting time</span>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default BlindDatePage;
