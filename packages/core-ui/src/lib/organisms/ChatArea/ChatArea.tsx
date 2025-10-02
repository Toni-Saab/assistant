// packages/core-ui/src/lib/organisms/ChatArea/ChatArea.tsx

'use client';

import { forwardRef } from 'react'; 
import { ChatInput, MessageBubble } from '../../molecules';

type Message = { 
    id: string; 
    text: string; 
    isUser: boolean; 
};
const DUMMY_WELCOME_TEXT = 'Start your chat with the assistant! Type a message below.';

type ChatAreaProps = {
    messages: Message[];
    onSendMessage: (message: string) => void;
    isHistoryEmpty: boolean; 
};

const ChatArea = forwardRef<HTMLDivElement, ChatAreaProps>(
    ({ messages, onSendMessage, isHistoryEmpty }, ref) => {
        
        const shouldCenterContent = isHistoryEmpty && messages.length === 0;

        return (
            <main className="flex flex-col flex-1 h-full bg-surface-dark">
                
                <div 
                    ref={ref} 
                    className={`
                        flex flex-col 
                        flex-1 p-8 
                        overflow-y-auto
                        w-full mx-auto 
                        ${shouldCenterContent ? 'justify-center items-center' : ''}
                    `}
                >
                    {shouldCenterContent ? (
                        <div className="flex flex-col items-center w-full">
                            <h1 className="text-2xl font-semibold text-text-muted mb-8">
                                {DUMMY_WELCOME_TEXT}
                            </h1>
                            <div className="w-full max-w-xl">
                                <ChatInput 
                                    onSendMessage={onSendMessage} 
                                    shouldGlow={true} 
                                    messageHistory={[]} 
                                />
                            </div>
                        </div>
                    ) : (
                        <div className="flex flex-col w-full space-y-2">
                            {messages.map((msg) => (
                                <MessageBubble key={msg.id} text={msg.text} isUser={msg.isUser} />
                            ))}
                        </div>
                    )}
                </div>
                
                {/* 2. ChatInput: pinned to the bottom if chat is not empty */}
                {!shouldCenterContent && (
                    <div className="w-full mx-auto p-4 max-w-4xl">
                        <ChatInput 
                            onSendMessage={onSendMessage} 
                            shouldGlow={false} 
                            messageHistory={messages.map(m => m.text)}
                        />
                    </div>
                )}
            </main>
        );
    }
);

ChatArea.displayName = 'ChatArea';

export { ChatArea };