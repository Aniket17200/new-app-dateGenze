import React from 'react';
import Sidebar from '../components/messaging/Sidebar';
import ChatList from '../components/messaging/ChatList';
import ChatWindow from '../components/messaging/ChatWindow';
import { useChatSystem } from '../hooks/useChatSystem';

const MessagingApp: React.FC = () => {
    const {
        chats,
        activeChat,
        activeChatId,
        setActiveChatId,
        inputText,
        setInputText,
        sendMessage,
        handleKeyPress,
        messagesEndRef
    } = useChatSystem();

    return (
        <div className="bg-background-light dark:bg-background-dark font-display text-[#111318] dark:text-white h-screen overflow-hidden flex">
            {/* Global Sidebar (Hidden on mobile usually, or toggleable) */}
            <div className="hidden lg:block h-full">
                <Sidebar />
            </div>

            <main className="flex-1 flex h-full overflow-hidden bg-background-light dark:bg-background-dark relative">
                {/* Background blobs */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
                    <div className="absolute top-10 left-10 w-96 h-96 bg-blue-100/40 rounded-full blur-3xl opacity-50"></div>
                    <div className="absolute bottom-10 right-10 w-96 h-96 bg-pink-100/40 rounded-full blur-3xl opacity-50"></div>
                </div>

                {/* Chat List Column */}
                <ChatList
                    chats={chats}
                    activeChatId={activeChatId}
                    onSelectChat={setActiveChatId}
                />

                {/* Chat Window Column (Conditional rendering on mobile handled via CSS classes in components or here) */}
                <div className={`flex-1 w-full h-full ${activeChatId ? 'flex' : 'hidden md:flex'}`}>
                    <ChatWindow
                        chat={activeChat}
                        inputText={inputText}
                        setInputText={setInputText}
                        onSend={sendMessage}
                        onKeyDown={handleKeyPress}
                        messagesEndRef={messagesEndRef}
                        onBack={() => setActiveChatId(null)}
                    />
                </div>
            </main>
        </div>
    );
};

export default MessagingApp;
