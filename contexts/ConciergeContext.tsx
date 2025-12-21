import React, { createContext, useContext, useState, useEffect, useRef, ReactNode } from 'react';
import { Chat } from '@google/genai';
import { ChatMessage, GroundingMetadata } from '../types';
import { createChatSession, sendMessageToConcierge } from '../services/gemini';

interface ConciergeContextType {
    messages: ChatMessage[];
    isLoading: boolean;
    apiError: boolean;
    sendMessage: (text: string) => Promise<void>;
}

const ConciergeContext = createContext<ConciergeContextType | undefined>(undefined);

export const ConciergeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [messages, setMessages] = useState<ChatMessage[]>([
        { role: 'model', text: "Hi Michelle! I'm your apartment concierge. Need to find a coffee shop, or want to know how to use the TV?" }
    ]);
    const [isLoading, setIsLoading] = useState(false);
    const [apiError, setApiError] = useState(false);
    const chatSessionRef = useRef<Chat | null>(null);

    useEffect(() => {
        try {
            chatSessionRef.current = createChatSession();
            if (!chatSessionRef.current) {
                setApiError(true);
            }
        } catch (error) {
            console.error('Error initializing chat:', error);
            setApiError(true);
        }
    }, []);

    const sendMessage = async (userMsg: string) => {
        if (!userMsg.trim()) return;

        // Optimistic checking
        if (!chatSessionRef.current) {
            // Try to re-init if failed or null initially?
            // For now, if ref is null, we can't chat
            return;
        }

        setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
        setIsLoading(true);

        try {
            const { text, groundingMetadata } = await sendMessageToConcierge(chatSessionRef.current, userMsg);
            setMessages(prev => [...prev, { role: 'model', text, groundingMetadata }]);
        } catch (error) {
            setMessages(prev => [...prev, { role: 'model', text: "Oops, I disconnected briefly. Mind trying again?", isError: true }]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <ConciergeContext.Provider value={{ messages, isLoading, apiError, sendMessage }}>
            {children}
        </ConciergeContext.Provider>
    );
};

export const useConcierge = () => {
    const context = useContext(ConciergeContext);
    if (context === undefined) {
        throw new Error('useConcierge must be used within a ConciergeProvider');
    }
    return context;
};
