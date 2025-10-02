// apps/assistant/src/app/ChatLogic.tsx

'use client';

import React, { useEffect, useRef } from 'react';
import { ChatScreen, Button } from '@iauti/core-ui'; 
import { useChatStore } from '@iauti/core-logic'; 

function ChatLogic() {
    
    const { 
        isLoggedIn, 
        messages, 
        activeChatId, 
        chatHistory, 
        setIsLoggedIn,
        handleNewChat,
        handleSelectChat,
        handleSendMessage,
        handleLogOut,
        loadHistory,
    } = useChatStore();
    
    const scrollRef = useRef<HTMLDivElement>(null); 

    // 1. LOCAL STORAGE LOGIC: LOADING (Запускается на клиенте, обновляет isLoggedIn)
    useEffect(() => {
        loadHistory();
    }, [loadHistory]);

    // 2. AUTO SCROLL LOGIC
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]); 
    
    // 3. RENDERING
    const isHistoryEmpty = activeChatId === '';
    
    // На сервере isLoggedIn = false.
    // При гидратации useEffect загружает историю и сразу обновляет isLoggedIn.
    // Это работает, потому что loadHistory теперь содержит логику установки isLoggedIn.
    if (!isLoggedIn) {
        return (
            <div className="flex justify-center items-center w-screen h-screen">
                <Button 
                    onClick={() => setIsLoggedIn(true)} 
                    className="
                        px-8 py-4 text-lg 
                        bg-brand hover:bg-brand-hover 
                        rounded-lg font-semibold
                    "
                >
                    Open Chat
                </Button>
            </div>
        );
    }
    
    return (
        <ChatScreen
            onNewChat={handleNewChat}
            onSelectChat={handleSelectChat}
            activeChatId={activeChatId}
            messages={messages}
            onSendMessage={handleSendMessage}
            isHistoryEmpty={isHistoryEmpty}
            chatHistory={chatHistory} 
            scrollRef={scrollRef}
            onLogOut={handleLogOut}
        />
    );
}

export { ChatLogic };