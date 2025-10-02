// packages/core-ui/src/lib/molecules/ChatHistoryCell/ChatHistoryCell.tsx

'use client';

import React, { useState, useEffect } from 'react';
import { PaperAirplaneIcon } from '@heroicons/react/24/solid';
import { Button, Icon, Input } from '../../atoms';

type ChatInputProps = {
    onSendMessage: (message: string) => void;
    shouldGlow?: boolean;
    messageHistory?: string[];
};

function ChatInput({ onSendMessage, shouldGlow = false, messageHistory = [] }: ChatInputProps) {
    const [message, setMessage] = useState('');
    const [isActiveChat, setIsActiveChat] = useState(false);

    useEffect(() => {
        setIsActiveChat(messageHistory.length > 0);
    }, [messageHistory]);

    const handleSend = () => {
        const trimmedMessage = message.trim();
        if (trimmedMessage) {
            onSendMessage(trimmedMessage);
            setMessage('');
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') handleSend();
    };

    const isMessageEmpty = message.trim() === '';

    const inputShadowClass = shouldGlow && !isActiveChat
        ? 'shadow-[0_0_25px_rgba(0,230,118,0.5)] ring-2 ring-[#00E676] transition-all duration-400'
        : 'shadow-none ring-2 ring-[#00E676] transition-all duration-400';

    return (
        <div
            className={`
                flex items-center 
                w-full p-2 
                rounded-xl 
                bg-surface-light 
                ${inputShadowClass}
            `}
        >
            <Input
                placeholder="Ask about events in Austria..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={handleKeyPress}
                className="flex-1 rounded-xl bg-surface-light"
            />

            <Button
                onClick={handleSend}
                disabled={isMessageEmpty}
                className={`
                    w-12 h-12 p-0 
                    ml-2 
                    rounded-lg 
                    ${isMessageEmpty ? 'opacity-50' : 'bg-accent-dark hover:bg-accent'}
                `}
            >
                <Icon IconComponent={PaperAirplaneIcon} className="w-8 h-8" />
            </Button>
        </div>
    );
}

export { ChatInput };