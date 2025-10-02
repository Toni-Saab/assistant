import { create } from 'zustand';


type Message = {
    id: string; 
    text: string; 
    isUser: boolean;
};
type ChatHistoryItem = {
    id: string; 
    label: string; 
    messages: Message[]; 
};
const STORAGE_KEY = 'assistantChatHistory';

type ChatState = {
    isLoggedIn: boolean;
    messages: Message[];
    activeChatId: string;
    chatHistory: ChatHistoryItem[];
    
    loadHistory: () => void;
    saveHistory: (history: ChatHistoryItem[]) => void;
    setIsLoggedIn: (status: boolean) => void;
    handleNewChat: () => void;
    handleSelectChat: (id: string) => void;
    handleLogOut: () => void;
    handleSendMessage: (text: string) => void;
};

// --- PRIMARY ZUSTAND STORE ---

const useChatStore = create<ChatState>((set, get) => ({
    isLoggedIn: false,
    messages: [],
    activeChatId: '',
    chatHistory: [],
    
    loadHistory: () => {
        // SSR protection: localStorage is only available on the client side
        if (typeof window === 'undefined') return;

        try {
            const storedHistory = localStorage.getItem(STORAGE_KEY);
            if (storedHistory) {
                const history = JSON.parse(storedHistory) as ChatHistoryItem[];
                
                // CORE LOGIC: If history is found, consider the user "logged in"
                set({ 
                    chatHistory: history,
                    isLoggedIn: history.length > 0 // Set true if history is not empty
                });
            }
        } catch (e) {
            console.error('Failed to load chat history from localStorage', e);
        }
    },

    saveHistory: (history) => {
        // SSR protection
        if (typeof window === 'undefined') return;

        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
        } catch (e) {
            console.error('Failed to save chat history to localStorage', e);
        }
    },

    setIsLoggedIn: (status) => set({ isLoggedIn: status }),

    handleNewChat: () => set({ activeChatId: '', messages: [] }),

    handleSelectChat: (id) => {
        const chat = get().chatHistory.find(c => c.id === id);
        set({ 
            activeChatId: id,
            messages: chat ? chat.messages : []
        });
    },
    
    handleLogOut: () => set({ 
        isLoggedIn: false,
        activeChatId: '',
        messages: []
    }),

    handleSendMessage: (text) => {
        const { activeChatId, chatHistory, saveHistory } = get();
        // Generates a new ID if no chat is currently active (i.e., this is the first message in a new chat)
        const currentChatId = activeChatId || Date.now().toString(); 
        
        // 1. User message object creation
        const newUserMessage: Message = {
            id: Date.now().toString(),
            text,
            isUser: true,
        };
        
        // Update UI and set the current chat as active
        set((state) => ({ 
            messages: [...state.messages, newUserMessage],
            activeChatId: currentChatId 
        }));
        
        // 2. Update history logic
        let updatedChatHistory: ChatHistoryItem[];
        const chatIndex = chatHistory.findIndex(c => c.id === currentChatId);

        if (chatIndex !== -1) {
            // Case A: Chat already exists (update it)
            updatedChatHistory = chatHistory.map((chat, index) => 
                index === chatIndex 
                    ? { ...chat, messages: [...chat.messages, newUserMessage] }
                    : chat
            );
        } else {
            // Case B: Create new chat (first message in a new conversation)
            const newChat: ChatHistoryItem = { 
                id: currentChatId, 
                // Use a consistent format to avoid hydration errors
                label: new Date().toLocaleString('de-DE', { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }), 
                messages: [newUserMessage] 
            };
            updatedChatHistory = [newChat, ...chatHistory]; 
        }
        
        set({ chatHistory: updatedChatHistory });
        saveHistory(updatedChatHistory); 

        // 3. Simulate bot response (replace with API call later)
        setTimeout(() => {
            const botResponse: Message = {
                id: Date.now().toString() + '-bot',
                text: `Got your message: "${text}". I am processing your request now.`,
                isUser: false,
            };
            
            // Update UI and history after bot response
            set((state) => {
                const newMessages = [...state.messages, botResponse];
                
                // Find and update history in the store with the bot's message
                const finalHistory = state.chatHistory.map(chat => 
                    chat.id === currentChatId 
                        ? { ...chat, messages: [...chat.messages, botResponse] }
                        : chat
                );
                
                saveHistory(finalHistory);
                
                return { 
                    messages: newMessages,
                    chatHistory: finalHistory
                };
            });
            
        }, 500);
    },
}));

export { useChatStore };
