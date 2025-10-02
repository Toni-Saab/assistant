// packages/core-ui/src/lib/organisms/ChatScreen/ChatScreen.tsx

'use client';

import { Sidebar } from '../Sidebar/Sidebar'; 
import { ChatArea } from '../ChatArea/ChatArea';
import { RefObject } from 'react';

type Message = { 
    id: string; 
    text: string; 
    isUser: boolean; 
};

type ChatHistoryItem = { 
    id: string; 
    label: string; 
    messages?: Message[]; 
};

type ChatScreenProps = {
    onNewChat: () => void;
    onSelectChat: (id: string) => void;
    activeChatId?: string;
    chatHistory: ChatHistoryItem[]; 
    onLogOut: () => void; 
    
    messages: Message[];
    onSendMessage: (message: string) => void;
    isHistoryEmpty: boolean; 
    scrollRef: RefObject<HTMLDivElement | null>;
};

function ChatScreen({ 
    onNewChat, 
    onSelectChat, 
    activeChatId, 
    chatHistory, 
    onLogOut,
    messages, 
    onSendMessage,
    isHistoryEmpty,
    scrollRef 
}: ChatScreenProps) {
    
    return (
        <div 
            className="
                flex 
                w-screen h-screen 
                bg-surface-base 
                text-text-base 
                overflow-hidden
            "
        >
            <Sidebar 
                onNewChat={onNewChat} 
                onSelectChat={onSelectChat} 
                activeChatId={activeChatId}
                chatHistory={chatHistory} 
                onLogOut={onLogOut}
            />
            
            <ChatArea 
                ref={scrollRef}
                messages={messages} 
                onSendMessage={onSendMessage} 
                isHistoryEmpty={isHistoryEmpty}
            />
        </div>
    );
}

export { ChatScreen };