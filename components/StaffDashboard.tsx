import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth.tsx';
import { AprioriLogo, LogoutIcon, PlusIcon, BotIcon, UserIcon, SendIcon, TrashIcon } from './icons.tsx';
import { ChatMessage, MessageSender, SavedChart, AIResponseContent, Conversation } from '../types.ts';
import { getAIResponse } from '../services/geminiService.ts';
import * as reportService from '../services/reportService.ts';
import * as conversationService from '../services/conversationService.ts';
import Markdown from 'react-markdown';
import { DataChart, DataTable } from './DataVisualizations.tsx';
import { COUNTRY_DATA_STRUCTURE, CONSUMER_DATA_STRUCTURE, COMPANY_DATA_STRUCTURE } from '../constants.ts';


const NewQueryScreen: React.FC<{ onStartQuery: (prompt: string) => void }> = ({ onStartQuery }) => {
    const [customQuery, setCustomQuery] = useState('');
    
    const useCases = [
        ...COUNTRY_DATA_STRUCTURE.slice(0, 5).map(s => s.name),
        ...CONSUMER_DATA_STRUCTURE.slice(0, 2).map(s => s.name),
        ...COMPANY_DATA_STRUCTURE.slice(0, 2).map(s => s.name),
        'Competitive Landscape'
    ];

    const handleCustomQuerySubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (customQuery.trim()) {
            onStartQuery(customQuery.trim());
            setCustomQuery('');
        }
    };

    return (
        <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
            <div className="max-w-4xl w-full">
                <h1 className="text-3xl font-bold text-gray-800 font-serif">New Report</h1>
                <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
                    Start by selecting an analysis category or ask your own question below.
                </p>
                <div className="mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {useCases.map((useCase) => (
                        <button
                            key={useCase}
                            onClick={() => onStartQuery(`Tell me about ${useCase}`)}
                            className="p-4 bg-gray-50 hover:bg-white hover:shadow-md rounded-lg text-left transition-all border border-gray-200"
                        >
                            <h3 className="font-serif text-md font-semibold text-gray-800">{useCase}</h3>
                        </button>
                    ))}
                </div>

                <div className="mt-10 pt-8 border-t border-gray-200">
                     <p className="text-gray-600 mb-4">Or start with your own question</p>
                     <form onSubmit={handleCustomQuerySubmit} className="max-w-2xl mx-auto">
                        <div className="relative">
                             <textarea
                                rows={2}
                                value={customQuery}
                                onChange={(e) => setCustomQuery(e.target.value)}
                                placeholder="e.g., 'Compare GDP growth for France and Germany in the last 3 years.'"
                                className="w-full pl-4 pr-32 py-3 border rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-red-700"
                             />
                             <button
                                type="submit"
                                disabled={!customQuery.trim()}
                                className="absolute right-2 top-1/2 -translate-y-1/2 px-5 py-2 flex items-center justify-center rounded-full text-sm font-semibold text-white bg-red-800 hover:bg-red-900 disabled:bg-gray-300 transition-colors"
                             >
                                 Generate
                             </button>
                        </div>
                     </form>
                </div>
            </div>
        </div>
    );
};


const ReportViewer: React.FC<{
    messages: ChatMessage[];
    isLoading: boolean;
    onSend: (text: string) => void;
    onSaveChart: (chartContent: AIResponseContent, query: string) => void;
}> = ({ messages, isLoading, onSend, onSaveChart }) => {
    const [input, setInput] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const { user } = useAuth();
    const userInitial = user?.email[0] || 'U';

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, isLoading]);
    
    const handleSend = () => {
        if (!input.trim() || isLoading) return;
        onSend(input);
        setInput('');
    };

    return (
        <div className="flex flex-col h-full bg-white overflow-hidden">
             <div className="p-4 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
                <h2 className="text-lg font-semibold text-gray-800 truncate">Generated Report</h2>
            </div>
            <div className="flex-1 p-6 space-y-6 overflow-y-auto">
                {messages.map((msg, index) => (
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
                                        <div className="mt-4 bg-white p-4 rounded-lg border relative group">
                                            <DataChart type={msg.content.chartType} data={msg.content.chartData} />
                                            <button 
                                                onClick={() => {
                                                    let precedingQuery = "Untitled Query";
                                                    for (let i = index - 1; i >= 0; i--) {
                                                        if (messages[i].sender === MessageSender.User && messages[i].text) {
                                                            precedingQuery = messages[i].text;
                                                            break;
                                                        }
                                                    }
                                                    if (msg.content) {
                                                        onSaveChart(msg.content, precedingQuery);
                                                    }
                                                }}
                                                className="absolute top-2 right-2 px-3 py-1 text-xs font-semibold rounded-md text-white bg-green-600 hover:bg-green-700 transition-all opacity-0 group-hover:opacity-100"
                                            >
                                                Save to Dashboard
                                            </button>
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
                        placeholder="Ask a follow-up question..."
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

const StaffDashboard: React.FC = () => {
    const { user, logout } = useAuth();
    const [view, setView] = useState<'dashboard' | 'new_query'>('dashboard');
    const [savedCharts, setSavedCharts] = useState<SavedChart[]>([]);
    const [conversations, setConversations] = useState<Conversation[]>([]);
    const [activeConversationId, setActiveConversationId] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        setSavedCharts(reportService.getSavedCharts());
        setConversations(conversationService.getConversations());
    }, []);

    const activeConversation = conversations.find(c => c.id === activeConversationId);

    const handleStartQuery = async (query: string) => {
        const userMessage: ChatMessage = {
            id: `user-${Date.now()}`,
            sender: MessageSender.User,
            text: query,
            timestamp: new Date().toISOString()
        };
        
        const newConversation: Conversation = {
            id: `conv-${Date.now()}`,
            title: query.substring(0, 50) + (query.length > 50 ? '...' : ''),
            messages: [userMessage],
            createdAt: new Date().toISOString(),
        };

        conversationService.saveConversation(newConversation);
        setConversations(prev => [newConversation, ...prev]);
        setActiveConversationId(newConversation.id);
        setView('dashboard'); // Switch view to show the report viewer
        setIsLoading(true);
        
        try {
            const aiContent = await getAIResponse([userMessage]);
            const aiMessage: ChatMessage = {
                id: `ai-${Date.now()}`,
                sender: MessageSender.AI,
                content: aiContent,
                timestamp: new Date().toISOString()
            };
            
            const updatedConv = { ...newConversation, messages: [userMessage, aiMessage] };
            conversationService.saveConversation(updatedConv);
            setConversations(prev => prev.map(c => c.id === updatedConv.id ? updatedConv : c));

        } catch (error) {
            console.error("Error fetching AI response", error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleSendFollowUp = async (query: string) => {
        if (!activeConversation) return;

        const userMessage: ChatMessage = {
            id: `user-${Date.now()}`,
            sender: MessageSender.User,
            text: query,
            timestamp: new Date().toISOString()
        };

        const updatedMessages = [...activeConversation.messages, userMessage];
        const updatedConversation = { ...activeConversation, messages: updatedMessages };

        setConversations(prev => prev.map(c => c.id === updatedConversation.id ? updatedConversation : c));
        setIsLoading(true);

        try {
             const aiContent = await getAIResponse(updatedMessages);
             const aiMessage: ChatMessage = {
                id: `ai-${Date.now()}`,
                sender: MessageSender.AI,
                content: aiContent,
                timestamp: new Date().toISOString()
            };

            const finalConversation = { ...updatedConversation, messages: [...updatedMessages, aiMessage] };
            conversationService.saveConversation(finalConversation);
            setConversations(prev => prev.map(c => c.id === finalConversation.id ? finalConversation : c));

        } catch (error) {
             console.error("Error fetching AI follow-up", error);
        } finally {
            setIsLoading(false);
        }
    };
    
    const handleSaveChart = (chartContent: AIResponseContent, query: string) => {
        if (!chartContent.chartData || !chartContent.chartType) return;
        const title = query.substring(0, 50) || "Untitled Chart";

        reportService.saveChart({
            title,
            query,
            narrative: chartContent.narrative,
            chartType: chartContent.chartType,
            chartData: chartContent.chartData,
        });
        setSavedCharts(reportService.getSavedCharts());
        alert('Chart saved to dashboard!');
    };

    const handleDeleteChart = (id: string) => {
        if (window.confirm("Are you sure you want to delete this chart from your dashboard?")) {
            reportService.deleteChart(id);
            setSavedCharts(reportService.getSavedCharts());
        }
    };

    const handleDeleteConversation = (id: string) => {
        if (window.confirm("Are you sure you want to delete this conversation?")) {
            conversationService.deleteConversation(id);
            setConversations(prev => prev.filter(c => c.id !== id));
            if (activeConversationId === id) {
                setActiveConversationId(null);
                setView('dashboard');
            }
        }
    };

    const handleNewReport = () => {
        setActiveConversationId(null);
        setView('new_query');
    };

    const renderMainContent = () => {
        if (activeConversation) {
            return <ReportViewer messages={activeConversation.messages} isLoading={isLoading} onSend={handleSendFollowUp} onSaveChart={handleSaveChart} />;
        }
        
        switch (view) {
            case 'new_query':
                return <NewQueryScreen onStartQuery={handleStartQuery} />;
            case 'dashboard':
            default:
                return (
                    <div className="p-8">
                        <h1 className="text-3xl font-bold text-gray-800 font-serif mb-6">My Dashboard</h1>
                        {savedCharts.length === 0 ? (
                            <div className="text-center py-16 border-2 border-dashed border-gray-300 rounded-lg">
                                <h2 className="text-xl font-semibold text-gray-700">Your dashboard is empty.</h2>
                                <p className="text-gray-500 mt-2">Generate a report and save charts to build your personal dashboard.</p>
                                <button
                                    onClick={handleNewReport}
                                    className="mt-6 px-5 py-2.5 text-sm font-semibold rounded-lg text-white bg-red-800 hover:bg-red-900 transition-colors"
                                >
                                    Create New Report
                                </button>
                            </div>
                        ) : (
                           <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                {savedCharts.map(chart => (
                                    <div key={chart.id} className="bg-white p-5 rounded-lg shadow-sm border border-gray-200 flex flex-col">
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <h3 className="font-serif font-bold text-lg text-gray-800">{chart.title}</h3>
                                                <p className="text-sm text-gray-500 mt-1">Original query: "{chart.query}"</p>
                                            </div>
                                            <button onClick={() => handleDeleteChart(chart.id)} className="p-1.5 text-red-500 hover:bg-red-100 rounded-full flex-shrink-0">
                                                <TrashIcon className="w-5 h-5" />
                                            </button>
                                        </div>
                                        <div className="prose prose-sm max-w-none text-gray-600 my-4">
                                            <Markdown>{chart.narrative}</Markdown>
                                        </div>
                                        <div className="mt-auto pt-4 border-t border-gray-100">
                                            <DataChart type={chart.chartType} data={chart.chartData} />
                                        </div>
                                        <p className="text-xs text-gray-400 mt-4 text-right">Saved: {new Date(chart.createdAt).toLocaleDateString()}</p>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                );
        }
    };

    return (
        <div className="flex h-screen bg-gray-50 font-sans">
            <nav className="w-80 bg-white border-r border-gray-200 flex-shrink-0 flex flex-col">
                <div className="p-4 border-b border-gray-200">
                    <AprioriLogo />
                </div>
                <div className="p-4">
                    <button 
                        onClick={handleNewReport}
                        className="w-full flex items-center justify-center space-x-2 px-4 py-2 text-sm font-semibold rounded-lg text-white bg-red-800 hover:bg-red-900 transition-colors"
                    >
                        <PlusIcon className="w-5 h-5" />
                        <span>New Report</span>
                    </button>
                </div>
                <div className="flex-1 overflow-y-auto px-4 space-y-2">
                    <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 px-2">History</h3>
                    <ul>
                        {conversations.map(conv => (
                            <li key={conv.id}>
                                <a 
                                    href="#"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        setActiveConversationId(conv.id);
                                        setView('dashboard'); // Set view to allow report viewer to show
                                    }}
                                    className={`flex items-center justify-between p-2 rounded-lg text-sm group ${activeConversationId === conv.id ? 'bg-red-50 text-red-800 font-semibold' : 'text-gray-700 hover:bg-gray-100'}`}
                                >
                                    <span className="truncate flex-1 pr-2">{conv.title}</span>
                                    <button 
                                        onClick={(e) => { e.stopPropagation(); handleDeleteConversation(conv.id); }}
                                        className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-red-600 p-1 rounded-full"
                                    >
                                        <TrashIcon className="w-4 h-4" />
                                    </button>
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </nav>
            <div className="flex-1 flex flex-col min-w-0">
                 <header className="flex-shrink-0 flex items-center justify-between p-4 bg-white border-b border-gray-200 shadow-sm">
                    <button 
                        onClick={() => { setActiveConversationId(null); setView('dashboard'); }} 
                        className={`text-sm font-semibold ${!activeConversationId && view === 'dashboard' ? 'text-red-800' : 'text-gray-600'}`}
                    >
                        Dashboard
                    </button>
                    <div className="flex items-center space-x-4">
                        <span className="text-sm text-gray-600">Welcome, <span className="font-semibold">{user?.email}</span></span>
                        <button onClick={logout} className="p-2 rounded-full hover:bg-red-50 text-gray-500 hover:text-red-800 transition-colors" title="Logout">
                            <LogoutIcon className="h-5 w-5" />
                        </button>
                    </div>
                </header>
                <main className="flex-1 overflow-y-auto bg-gray-100">
                    {renderMainContent()}
                </main>
            </div>
        </div>
    );
};

export default StaffDashboard;