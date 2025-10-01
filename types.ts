export enum Role {
    Admin = 'admin',
    Staff = 'staff',
}

export interface User {
    id: number;
    email: string;
    role: Role;
    status: 'active' | 'disabled';
}

export interface DataSet {
    name: string;
    records: Record<string, any>[];
}

export enum MessageSender {
    User = 'user',
    AI = 'ai',
}

// Structured content for an AI response message
export interface AIResponseContent {
    queryType: 'Direct Data' | 'Outlook Data' | 'Future-of Data' | 'Eccentric Data' | 'General' | string;
    narrative: string;
    chartType?: 'line' | 'bar' | 'scatter' | 'pie';
    chartData?: Record<string, any>[];
    tableData?: Record<string, any>[];
}


export interface ChatMessage {
    id: string;
    sender: MessageSender;
    text?: string; // For user messages
    content?: AIResponseContent; // For AI messages
    timestamp: string;
}

export interface Conversation {
    id:string;
    title: string;
    messages: ChatMessage[];
    createdAt: string;
}

export interface QueryLogEntry {
    id: string;
    userId: number;
    query: string;
    response?: string;
    isUnanswered: boolean;
    timestamp: string;
}

// Types for Admin Data Management
export interface Indicator {
    name: string;
}

export interface SubSubsection {
    name: string;
    indicators: Indicator[];
}

export interface Subsection {
    name: string;
    subSubsections: SubSubsection[];
}

// Type for Query Mapping
export interface Mapping {
    id: string;
    category: string;
    indicators: string[];
}

// Type for Staff Saved Charts on Dashboard
export interface SavedChart {
    id: string;
    title: string;
    query: string;
    narrative: string;
    chartType: 'line' | 'bar' | 'scatter' | 'pie';
    chartData: Record<string, any>[];
    createdAt: string;
}