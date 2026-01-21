import React from 'react';
import { useAuth } from '../../context/AuthContext';
import type { ChatThread } from '../../types/chat';

interface ChatWindowProps {
    chat: ChatThread | null;
    inputText: string;
    setInputText: (text: string) => void;
    onSend: () => void;
    onKeyDown: (e: React.KeyboardEvent) => void;
    messagesEndRef: React.RefObject<HTMLDivElement | null>;
    onBack: () => void;
}

const ChatWindow: React.FC<ChatWindowProps> = ({
    chat, inputText, setInputText, onSend, onKeyDown, messagesEndRef, onBack
}) => {
    const { getUserId } = useAuth();
    const currentUserId = getUserId();

    if (!chat) return <div className="flex-1 flex items-center justify-center text-gray-400">Select a chat to start messaging</div>;

    return (
        <div className="flex-1 flex flex-col h-full bg-white/40 dark:bg-surface-dark/40 backdrop-blur-sm relative z-10">

            {/* Chat Header */}
            <div className="h-20 px-4 md:px-8 flex items-center justify-between border-b border-gray-100 dark:border-gray-800 bg-white/80 dark:bg-surface-dark/90 backdrop-blur-md sticky top-0 z-20">
                <div className="flex items-center gap-4">
                    <button onClick={onBack} className="md:hidden p-2 -ml-2 text-gray-500">
                        <span className="material-symbols-outlined">arrow_back</span>
                    </button>
                    <div className="relative cursor-pointer">
                        <div className="size-11 rounded-full bg-cover bg-center shadow-sm border border-gray-100" style={{ backgroundImage: `url('${chat.user.avatar}')` }}></div>
                        {chat.user.isOnline && <span className="absolute bottom-0 right-0 size-3 bg-green-500 border-2 border-white rounded-full"></span>}
                    </div>
                    <div>
                        <h3 className="font-extrabold text-lg text-gray-900 dark:text-white flex items-center gap-2">
                            {chat.user.name}
                            {chat.user.isVerified && <span className="material-symbols-outlined text-blue-500 text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>}
                        </h3>
                        <p className="text-xs font-medium text-primary flex items-center gap-1">
                            {chat.user.isOnline ? 'Online Now' : 'Offline'}
                        </p>
                    </div>
                </div>
                <div className="flex items-center gap-1 md:gap-3">
                    {['call', 'videocam', 'more_horiz'].map((icon, i) => (
                        <React.Fragment key={i}>
                            {i === 2 && <div className="w-px h-6 bg-gray-200 dark:bg-gray-700 mx-1"></div>}
                            <button className="size-10 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center justify-center text-gray-500 transition-all">
                                <span className="material-symbols-outlined">{icon}</span>
                            </button>
                        </React.Fragment>
                    ))}
                </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-6 flex flex-col">
                <div className="flex justify-center my-4">
                    <span className="bg-gray-100 dark:bg-gray-800 text-gray-500 text-xs font-bold px-4 py-1.5 rounded-full shadow-sm">Today</span>
                </div>

                {chat.messages.map((msg) => {
                    const isMe = msg.senderId === currentUserId;
                    return (
                        <div key={msg.id} className={`flex items-end gap-3 max-w-[85%] md:max-w-[70%] group ${isMe ? 'self-end flex-row-reverse' : 'self-start'}`}>
                            <div className={`size-8 rounded-full bg-cover bg-center mb-1 shadow-sm shrink-0 ${isMe ? 'border-2 border-white' : ''}`} style={{ backgroundImage: `url('${isMe ? "https://lh3.googleusercontent.com/aida-public/AB6AXuA0maLNY1UzH7B7m4b1CSx6Y7z7P9_6Kh_cM3LNiXXF8lHp25dEEFXoqSzQb-F4tcZUJyrGOkfjpGOqbehM4QG74Q0WzwLTJwZ6SDMuTXs-YFmBe2qI2pZd3xX__n5OYzhsocrYUfTQT1xRVzQzcaA0v-eLSqZkmB6xdm-6I8Zc5lQY-ntwTt5YblvhOtoFaelTj_R2P4PoHvb6C6Q9m3QYk5nCynUOwiKHXBX8Zn6OooX8DF1JpAkp8aTajaevyIr2LtQI_L8VLVE" : chat.user.avatar}')` }}></div>
                            <div className={`flex flex-col gap-1 ${isMe ? 'items-end' : ''}`}>
                                <div className={`p-4 rounded-2xl shadow-sm text-sm leading-relaxed ${isMe
                                    ? 'bg-primary text-white rounded-br-none shadow-primary/20'
                                    : 'bg-white dark:bg-surface-dark border border-gray-100 dark:border-gray-700 rounded-bl-none shadow-message-bubble text-gray-800 dark:text-gray-200'
                                    }`}>
                                    {msg.text}
                                </div>
                                {isMe && (
                                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <span className="text-[10px] font-semibold text-gray-400">{msg.timestamp}</span>
                                        {msg.isRead && <span className="material-symbols-outlined text-[14px] text-primary">done_all</span>}
                                    </div>
                                )}
                            </div>
                        </div>
                    );
                })}
                {/* Fake typing indicator */}
                <div className="flex items-end gap-3 max-w-[80%] self-start mt-2">
                    <div className="size-8 rounded-full bg-cover bg-center mb-1 shadow-sm shrink-0" style={{ backgroundImage: `url('${chat.user.avatar}')` }}></div>
                    <div className="bg-white dark:bg-surface-dark border border-gray-100 dark:border-gray-700 px-4 py-3 rounded-2xl rounded-bl-none shadow-message-bubble flex items-center gap-1">
                        <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></span>
                        <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></span>
                        <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                    </div>
                </div>
                <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 md:p-6 bg-white/80 dark:bg-surface-dark/90 backdrop-blur-md border-t border-gray-100 dark:border-gray-800">
                <div className="flex items-end gap-3 bg-gray-50 dark:bg-gray-800 p-2 rounded-[2rem] border border-gray-200 dark:border-gray-700 shadow-inner focus-within:ring-2 focus-within:ring-primary/20 focus-within:border-primary/50 transition-all">
                    <button className="p-3 rounded-full text-gray-400 hover:text-primary hover:bg-white dark:hover:bg-gray-700 transition-colors">
                        <span className="material-symbols-outlined">add_circle</span>
                    </button>
                    <textarea
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        onKeyDown={onKeyDown}
                        className="flex-1 bg-transparent border-none focus:ring-0 p-3 max-h-32 resize-none text-sm text-gray-800 dark:text-gray-200 placeholder-gray-400 focus:outline-none"
                        placeholder="Type a message..."
                        rows={1}
                    ></textarea>
                    <button className="p-3 rounded-full text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors">
                        <span className="material-symbols-outlined">sentiment_satisfied</span>
                    </button>
                    <button onClick={onSend} className="btn-press p-3 rounded-full bg-primary text-white shadow-button-3d shadow-blue-600/20 hover:bg-blue-600 transition-all flex items-center justify-center">
                        <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>send</span>
                    </button>
                </div>
                <div className="flex justify-between items-center mt-3 px-4">
                    <p className="text-[10px] text-gray-400 font-medium hidden md:block">Press Enter to send</p>
                    <div className="flex gap-4 w-full md:w-auto justify-center md:justify-end">
                        <button className="text-xs font-bold text-gray-500 hover:text-secondary transition-colors flex items-center gap-1">
                            <span className="material-symbols-outlined text-[16px]">local_cafe</span> Date Invite
                        </button>
                        <button className="text-xs font-bold text-gray-500 hover:text-purple-500 transition-colors flex items-center gap-1">
                            <span className="material-symbols-outlined text-[16px]">videogame_asset</span> Play Game
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ChatWindow;
