export interface User {
    id: string;
    name: string;
    avatar: string;
    isOnline: boolean;
    isVerified: boolean;
}

export interface Message {
    id: string;
    text: string;
    senderId: string;
    timestamp: string;
    isRead: boolean;
    type: 'text' | 'image' | 'voice' | 'gif';
}

export interface ChatThread {
    id: string;
    user: User;
    lastMessage: string;
    lastMessageTime: string;
    unreadCount: number;
    messages: Message[];
}

// No more mock data - all data comes from API
