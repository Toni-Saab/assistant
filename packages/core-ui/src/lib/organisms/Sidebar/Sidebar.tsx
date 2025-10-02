// packages/core-ui/src/lib/organisms/Sidebar/Sidebar.tsx

'use client';

import { ChatHistoryCell } from '../../molecules/ChatHistoryCell/ChatHistoryCell';
import { Button } from '../../atoms/Button/Button'; 
import { Icon } from '../../atoms/Icon/Icon';
import { PlusIcon, PowerIcon } from '@heroicons/react/24/solid';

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

type SidebarProps = {
    onNewChat: () => void;
    onSelectChat: (id: string) => void;
    activeChatId?: string;
    chatHistory: ChatHistoryItem[]; 
    onLogOut: () => void; 
};

function Sidebar({ onNewChat, onSelectChat, activeChatId, chatHistory, onLogOut }: SidebarProps) {
    return (
        <aside 
            className={`
                flex flex-col 
                w-46 h-full
                p-4 
                bg-surface-light 
            `}
        >
            
            <div className="flex justify-between items-center mb-6">
                
                <Button 
                    onClick={onNewChat}
                    className="
                        flex items-center justify-center space-x-2
                        !bg-surface hover:bg-brand-hover
                        !px-3 !py-2 !rounded-md
                        text-text-base
                        text-sm font-medium
                        transition-colors
                    "
                >
                    <Icon 
                        IconComponent={PlusIcon} 
                        className="w-4 h-4"
                    />
                    <span>New Chat</span>
                </Button>
                
                <Button 
                    onClick={onLogOut}
                    title="Log Out"
                    className="
                        p-2 
                        text-text-muted hover:text-text-base 
                        rounded-md transition-colors
                        !bg-transparent hover:!bg-transparent
                    "
                >
                    <Icon 
                        IconComponent={PowerIcon}
                        className="w-5 h-5" 
                    />
                </Button>
            </div>
            
            <div className="flex-1 mt-4 overflow-y-auto custom-scrollbar-hidden px-3"> 
                {chatHistory.map((chat) => (
                    <ChatHistoryCell
                        key={chat.id}
                        label={chat.label}
                        onClick={() => onSelectChat(chat.id)}
                        isActive={chat.id === activeChatId} 
                    />
                ))}
            </div>
            
        </aside>
    );
}

export { Sidebar };