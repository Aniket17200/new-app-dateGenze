import { useState, useRef, useEffect, useCallback } from 'react';
import { useAuth, apiCall } from '../context/AuthContext';

export interface Message {
    id: string;
    text: string;
    senderId: string;
    timestamp: string;
    isRead: boolean;
    type: 'text' | 'image' | 'voice' | 'gif';
}

export interface ChatThread {
    id: string; // match_id
    user: {
        id: string;
        name: string;
        avatar: string;
        isOnline: boolean;
        isVerified: boolean;
    };
    lastMessage: string;
    lastMessageTime: string;
    unreadCount: number;
    messages: Message[];
}

export const useChatSystem = () => {
    const { getUserId } = useAuth();
    const [chats, setChats] = useState<ChatThread[]>([]);
    const [activeChatId, setActiveChatId] = useState<string | null>(null);
    const [inputText, setInputText] = useState("");
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const activeChat = chats.find(c => c.id === activeChatId) || null;
    const userId = getUserId();

    // Fetch all conversations
    const fetchConversations = useCallback(async () => {
        if (!userId) {
            setError("Not authenticated");
            setIsLoading(false);
            return;
        }

        try {
            setIsLoading(true);
            const response = await apiCall(`/conversations?user_id=${userId}`, {
                method: 'GET'
            });

            if (!response.ok) {
                const data = await response.json();
                throw new Error(data.error || 'Failed to fetch conversations');
            }

            const data = await response.json();
            console.log("[Chats] Loaded conversations:", data.conversations?.length || 0);

            // Transform to ChatThread format
            const threads: ChatThread[] = (data.conversations || []).map((conv: any) => ({
                id: conv.match_id,
                user: {
                    id: conv.other_user_id,
                    name: conv.other_user_name,
                    avatar: conv.other_user_photo,
                    isOnline: conv.other_user_online,
                    isVerified: false
                },
                lastMessage: conv.last_message,
                lastMessageTime: formatTimeAgo(conv.last_message_time),
                unreadCount: conv.unread_count,
                messages: [] // Messages loaded when chat is opened
            }));

            setChats(threads);
            setError(null);

            // Auto-select first chat if none selected
            if (threads.length > 0 && !activeChatId) {
                setActiveChatId(threads[0].id);
            }
        } catch (err: any) {
            console.error("[Chats] Error:", err);
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    }, [userId, activeChatId]);

    // Fetch messages for active chat
    const fetchMessages = useCallback(async (matchId: string) => {
        if (!userId || !matchId) return;

        try {
            const response = await apiCall(`/messages?match_id=${matchId}&user_id=${userId}`, {
                method: 'GET'
            });

            if (!response.ok) return;

            const data = await response.json();
            console.log("[Messages] Loaded for chat:", data.messages?.length || 0);

            // Transform messages
            const messages: Message[] = (data.messages || []).map((msg: any) => ({
                id: msg.id,
                text: msg.content,
                senderId: msg.sender_id,
                timestamp: formatTime(msg.created_at),
                isRead: msg.is_read,
                type: msg.message_type || 'text'
            }));

            // Update chat with messages
            setChats(prev => prev.map(chat => {
                if (chat.id === matchId) {
                    return {
                        ...chat,
                        messages,
                        unreadCount: 0, // Mark as read
                        user: {
                            ...chat.user,
                            name: data.otherUser?.name || chat.user.name,
                            avatar: data.otherUser?.photo || chat.user.avatar
                        }
                    };
                }
                return chat;
            }));
        } catch (err) {
            console.error("[Messages] Error fetching:", err);
        }
    }, [userId]);

    // Load conversations on mount
    useEffect(() => {
        fetchConversations();
    }, [fetchConversations]);

    // Load messages when active chat changes
    useEffect(() => {
        if (activeChatId) {
            fetchMessages(activeChatId);
        }
    }, [activeChatId, fetchMessages]);

    // Auto-scroll to bottom
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [activeChat?.messages]);

    // Send message
    const sendMessage = useCallback(async () => {
        if (!inputText.trim() || !activeChatId || !userId) return;

        const tempId = `temp-${Date.now()}`;
        const newMessage: Message = {
            id: tempId,
            text: inputText,
            senderId: userId,
            timestamp: 'Sending...',
            isRead: false,
            type: 'text'
        };

        // Optimistic update
        setChats(prev => prev.map(chat => {
            if (chat.id === activeChatId) {
                return {
                    ...chat,
                    messages: [...chat.messages, newMessage],
                    lastMessage: inputText,
                    lastMessageTime: "Now"
                };
            }
            return chat;
        }));

        setInputText("");

        try {
            const response = await apiCall('/messages', {
                method: 'POST',
                body: JSON.stringify({
                    match_id: activeChatId,
                    sender_id: userId,
                    content: inputText,
                    message_type: 'text'
                })
            });

            if (response.ok) {
                const data = await response.json();

                // Update with real message data
                setChats(prev => prev.map(chat => {
                    if (chat.id === activeChatId) {
                        return {
                            ...chat,
                            messages: chat.messages.map(msg =>
                                msg.id === tempId
                                    ? { ...msg, id: data.data?.id || msg.id, timestamp: formatTime(data.data?.created_at) }
                                    : msg
                            )
                        };
                    }
                    return chat;
                }));
            } else {
                // Revert on failure
                setChats(prev => prev.map(chat => {
                    if (chat.id === activeChatId) {
                        return {
                            ...chat,
                            messages: chat.messages.filter(msg => msg.id !== tempId)
                        };
                    }
                    return chat;
                }));
            }
        } catch (err) {
            console.error("[Send] Error:", err);
        }
    }, [inputText, activeChatId, userId]);

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    };

    return {
        chats,
        activeChat,
        activeChatId,
        setActiveChatId,
        inputText,
        setInputText,
        sendMessage,
        handleKeyPress,
        messagesEndRef,
        isLoading,
        error,
        refreshChats: fetchConversations,
        userId
    };
};

// Helper: Format time for display
function formatTime(dateString: string): string {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

// Helper: Format time ago
function formatTimeAgo(dateString: string): string {
    if (!dateString) return '';

    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 1) return 'Now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays === 1) return 'Yesterday';
    return `${diffDays}d ago`;
}
