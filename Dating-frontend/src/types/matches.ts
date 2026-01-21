export type MatchStatus = 'new' | 'online' | 'superlike' | 'active' | 'reconnect';

export interface MatchProfile {
    id: string;
    matchId: string;
    name: string;
    age: number;
    city: string;
    image: string;
    status: MatchStatus;
    timeStatus: string;
    distance?: string;
    isVerified: boolean;
    hasUnread: boolean;
    tags?: string[];
}

// No more mock data - all data comes from API
