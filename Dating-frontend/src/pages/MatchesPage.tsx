
import Sidebar from '../components/matches/Sidebar';
import MatchCard from '../components/matches/MatchCard';
import { useMatchFilter } from '../hooks/useMatchFilter';
import type { FilterType } from '../hooks/useMatchFilter';

const MatchesPage = () => {
    const { matches, activeFilter, setActiveFilter, searchQuery, setSearchQuery, totalNew, isLoading, error, refreshMatches } = useMatchFilter();

    const filters: { id: FilterType; label: string; icon?: string; colorClass?: string }[] = [
        { id: 'all', label: 'All Matches', colorClass: 'bg-primary text-white shadow-lg shadow-primary/25' },
        { id: 'unread', label: 'Unread', colorClass: 'hover:border-secondary hover:text-secondary' },
        { id: 'online', label: 'Online Now', colorClass: 'hover:border-green-500 hover:text-green-600' },
        { id: 'nearby', label: 'Near Me', icon: 'near_me', colorClass: 'hover:border-purple-500 hover:text-purple-600' },
    ];

    return (
        <div className="bg-background-light dark:bg-background-dark font-display text-[#111318] dark:text-white h-screen overflow-hidden flex selection:bg-primary/20">
            <Sidebar />

            <main className="flex-1 flex flex-col relative h-full overflow-hidden bg-background-light dark:bg-background-dark">
                {/* Background Blobs */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
                    <div className="absolute -top-[20%] right-[10%] w-[600px] h-[600px] bg-blue-100/40 rounded-full blur-[100px] mix-blend-multiply dark:mix-blend-overlay opacity-70"></div>
                    <div className="absolute top-[40%] -left-[10%] w-[500px] h-[500px] bg-pink-100/40 rounded-full blur-[100px] mix-blend-multiply dark:mix-blend-overlay opacity-60"></div>
                </div>

                {/* Header & Filter Section */}
                <div className="flex flex-col w-full z-10 bg-surface-light/90 dark:bg-surface-dark/90 backdrop-blur-xl border-b border-gray-100 dark:border-gray-800 sticky top-0">
                    <header className="flex items-center justify-between px-6 py-5 lg:px-10">
                        <div className="flex flex-col gap-0.5">
                            <div className="flex items-center gap-3">
                                <button className="xl:hidden p-2 -ml-2 text-gray-600 dark:text-gray-300">
                                    <span className="material-symbols-outlined">menu</span>
                                </button>
                                <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white tracking-tight">My Matches</h2>
                                <span className="bg-primary/10 text-primary text-xs font-bold px-2.5 py-1 rounded-lg">{totalNew} New</span>
                            </div>
                            <p className="text-sm text-gray-500 font-medium hidden md:block">Connect and start your journey today.</p>
                        </div>

                        <div className="flex items-center gap-4">
                            <div className="hidden md:flex items-center bg-gray-100 dark:bg-gray-800 rounded-full px-4 py-2.5 w-64 border border-transparent focus-within:border-primary/50 focus-within:bg-white dark:focus-within:bg-gray-900 transition-all">
                                <span className="material-symbols-outlined text-gray-400 text-[20px]">search</span>
                                <input
                                    className="bg-transparent border-none focus:ring-0 text-sm font-medium text-gray-700 dark:text-white w-full ml-2 placeholder-gray-400 outline-none"
                                    placeholder="Search matches..."
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            </div>
                            <div className="h-8 w-px bg-gray-200 dark:bg-gray-700 mx-1"></div>
                            <button className="size-11 flex items-center justify-center rounded-full bg-white dark:bg-surface-dark border border-gray-100 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:text-primary hover:border-primary/30 transition-all shadow-sm hover:shadow-md">
                                <span className="material-symbols-outlined">tune</span>
                            </button>
                        </div>
                    </header>

                    {/* Filter Bar */}
                    <div className="px-6 pb-4 lg:px-10 flex gap-3 overflow-x-auto no-scrollbar">
                        {filters.map(filter => {
                            const isActive = activeFilter === filter.id;
                            // Base classes
                            let classes = "flex items-center gap-2 px-5 py-2.5 rounded-full whitespace-nowrap transition-all shadow-sm hover:shadow-md border ";
                            // Conditionals
                            if (isActive && filter.id === 'all') classes += filter.colorClass + " border-transparent";
                            else if (isActive) classes += "bg-white dark:bg-surface-dark border-gray-200 dark:border-gray-700 ring-2 ring-primary ring-offset-2";
                            else classes += `bg-white dark:bg-surface-dark border-gray-200 dark:border-gray-700 ${filter.colorClass}`;

                            return (
                                <button
                                    key={filter.id}
                                    onClick={() => setActiveFilter(filter.id)}
                                    className={classes}
                                >
                                    {filter.id === 'online' && <div className="size-2 rounded-full bg-green-500 animate-pulse"></div>}
                                    <span className="text-sm font-bold">{filter.label}</span>
                                    {filter.icon && <span className="material-symbols-outlined text-lg">{filter.icon}</span>}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Content Grid */}
                <div className="flex-1 overflow-y-auto no-scrollbar p-6 lg:p-10 relative z-0">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-8 pb-20 max-w-[1800px] mx-auto">
                        {isLoading ? (
                            <div className="col-span-full flex flex-col items-center justify-center py-20">
                                <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent mb-4"></div>
                                <p className="text-gray-500 font-medium">Loading matches...</p>
                            </div>
                        ) : error ? (
                            <div className="col-span-full flex flex-col items-center justify-center py-20 text-gray-400">
                                <span className="material-symbols-outlined text-6xl mb-4 text-red-400">error</span>
                                <p className="text-lg font-medium text-red-500">{error}</p>
                                <button
                                    onClick={refreshMatches}
                                    className="mt-4 px-6 py-2 bg-primary text-white rounded-full font-bold hover:bg-blue-600"
                                >
                                    Try Again
                                </button>
                            </div>
                        ) : matches.length > 0 ? (
                            matches.map(profile => (
                                <MatchCard key={profile.id} profile={profile} />
                            ))
                        ) : (
                            <div className="col-span-full flex flex-col items-center justify-center py-20 text-gray-400">
                                <span className="material-symbols-outlined text-6xl mb-4">favorite_border</span>
                                <p className="text-lg font-medium">No matches yet</p>
                                <p className="text-sm">Start swiping to find your matches!</p>
                            </div>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default MatchesPage;
