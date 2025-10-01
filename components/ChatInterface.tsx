import React, { useState, useRef, useEffect } from 'react';
import { BotIcon, UserIcon, SendIcon } from './icons.tsx';
import { ChatMessage, MessageSender, Conversation, AIResponseContent } from '../types.ts';
import { getAIResponse } from '../services/geminiService.ts';
import Markdown from 'react-markdown';
import { useAuth } from '../hooks/useAuth.tsx';
import { DataChart, DataTable } from './DataVisualizations.tsx';

interface ChatInterfaceProps {
    conversation: Conversation;
    setConversations: React.Dispatch<React.SetStateAction<Conversation[]>>;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({ conversation, setConversations }) => {
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const { messages } = conversation;
    const { user } = useAuth();
    const userInitial = user?.email[0] || 'U';

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isLoading]);

    useEffect(() => {
        const fetchResponse = async (currentMessages: ChatMessage[]) => {
            setIsLoading(true);
            try {
                const aiContent = await getAIResponse(currentMessages);
                const aiMessage: ChatMessage = {
                    id: `ai-${Date.now()}`,
                    sender: MessageSender.AI,
                    content: aiContent,
                    timestamp: new Date().toISOString()
                };
                setConversations(prev => prev.map(c => 
                    c.id === conversation.id 
                        ? { ...c, messages: [...currentMessages, aiMessage] } 
                        : c
                ));
            } catch (error) {
                 console.error("Failed to get AI response:", error);
                 const errorContent: AIResponseContent = {
                    queryType: 'Error',
                    narrative: "Sorry, I ran into an issue. Please try again.",
                 };
                 const errorMessage: ChatMessage = {
                    id: `error-${Date.now()}`,
                    sender: MessageSender.AI,
                    content: errorContent,
                    timestamp: new Date().toISOString()
                 };
                 setConversations(prev => prev.map(c => 
                    c.id === conversation.id 
                        ? { ...c, messages: [...currentMessages, errorMessage] } 
                        : c
                ));
            } finally {
                setIsLoading(false);
            }
        };

        if (messages.length === 1 && messages[0].sender === MessageSender.User) {
            fetchResponse(messages);
        } else if (messages.length === 0) {
             const welcomeContent: AIResponseContent = {
                queryType: 'General',
                narrative: "Hello! I'm your A Priori data analyst. I can help you uncover trends in global GDP, inflation, and more. What would you like to explore first?",
             };
             const aiMessage: ChatMessage = {
                id: `ai-welcome-${Date.now()}`,
                sender: MessageSender.AI,
                content: welcomeContent,
                timestamp: new Date().toISOString()
            };
            setConversations(prev => prev.map(c => 
                c.id === conversation.id 
                    ? { ...c, messages: [aiMessage] } 
                    : c
            ));
        }
    }, [conversation.id, setConversations]);

    const handleSend = async () => {
        if (!input.trim() || isLoading) return;

        const userMessage: ChatMessage = {
            id: `user-${Date.now()}`,
            sender: MessageSender.User,
            text: input,
            timestamp: new Date().toISOString()
        };
        
        const isNewConversation = conversation.messages.length <= 1;
        const newTitle = isNewConversation && conversation.title === 'New Conversation' ? input : conversation.title;
        
        const updatedMessages = [...conversation.messages, userMessage];

        setConversations(prev => prev.map(c =>
            c.id === conversation.id
                ? { ...c, title: newTitle, messages: updatedMessages }
                : c
        ));
        
        setInput('');
        setIsLoading(true);

        try {
            const aiContent = await getAIResponse(updatedMessages);
            const aiMessage: ChatMessage = {
                id: `ai-${Date.now()}`,
                sender: MessageSender.AI,
                content: aiContent,
                timestamp: new Date().toISOString()
            };
            setConversations(prev => prev.map(c => 
                c.id === conversation.id 
                    ? { ...c, messages: [...updatedMessages, aiMessage] } 
                    : c
            ));
        } catch (error) {
             console.error("Failed to get AI response:", error);
            const errorContent: AIResponseContent = {
                queryType: 'Error',
                narrative: "Sorry, I ran into an issue processing your request. Please try again.",
            };
            const errorMessage: ChatMessage = {
                id: `error-${Date.now()}`,
                sender: MessageSender.AI,
                content: errorContent,
                timestamp: new Date().toISOString()
            };
            setConversations(prev => prev.map(c => 
                c.id === conversation.id 
                    ? { ...c, messages: [...updatedMessages, errorMessage] } 
                    : c
            ));
        } finally {
            setIsLoading(false);
        }
    };
    
    return (
        <div className="flex flex-col h-full bg-white overflow-hidden">
            <div className="flex-1 p-6 space-y-6 overflow-y-auto">
                {messages.map((msg) => (
                    <div key={msg.id} className={`flex items-start gap-4 ${msg.sender === MessageSender.User ? 'justify-end' : ''}`}>
                         {msg.sender === MessageSender.AI && <BotIcon />}
                        <div className={`max-w-3xl w-full`}>
                            {msg.sender === MessageSender.User ? (
                                <div className="float-right px-5 py-3 rounded-2xl bg-red-50 text-gray-800 rounded-br-none">
                                    <p>{msg.text}</p>
                                </div>
                            ) : (
                                <div className="px-5 py-3 rounded-2xl bg-gray-100 text-gray-800 rounded-bl-none">
                                    <div className="prose prose-sm max-w-none prose-p:my-2 prose-headings:my-3">
                                        <Markdown>{msg.content?.narrative || ''}</Markdown>
                                    </div>
                                    {msg.content?.chartData && msg.content.chartType && (
                                        <div className="mt-4 bg-white p-4 rounded-lg border">
                                            <DataChart type={msg.content.chartType} data={msg.content.chartData} />
                                        </div>
                                    )}
                                    {msg.content?.tableData && (
                                         <div className="mt-4 bg-white p-4 rounded-lg border">
                                            <DataTable data={msg.content.tableData} />
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                         {msg.sender === MessageSender.User && <UserIcon initial={userInitial} />}
                    </div>
                ))}
                {isLoading && (
                     <div className="flex items-start gap-4">
                        <BotIcon />
                        <div className="max-w-xl px-5 py-3 rounded-2xl bg-gray-100 text-gray-800 rounded-bl-none">
                           <div className="flex items-center space-x-2">
                               <div className="w-2 h-2 bg-red-800 rounded-full animate-pulse"></div>
                               <div className="w-2 h-2 bg-red-800 rounded-full animate-pulse" style={{animationDelay: '75ms'}}></div>
                               <div className="w-2 h-2 bg-red-800 rounded-full animate-pulse" style={{animationDelay: '150ms'}}></div>
                           </div>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>
            <div className="p-4 border-t border-gray-200 bg-white">
                <div className="relative max-w-3xl mx-auto">
                    <textarea
                        rows={1}
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleSend())}
                        placeholder="Ask a question..."
                        className="w-full pl-4 pr-14 py-3 border rounded-full bg-gray-50 focus:outline-none focus:ring-2 focus:ring-red-700 resize-none max-h-40"
                    />
                    <button
                        onClick={handleSend}
                        disabled={isLoading || !input.trim()}
                        className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full text-white bg-red-800 hover:bg-red-900 disabled:bg-gray-300 transition-colors"
                        title="Send Message"
                    >
                        <SendIcon className="w-5 h-5" />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ChatInterface;
