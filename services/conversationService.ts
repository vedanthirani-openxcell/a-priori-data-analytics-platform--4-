import { Conversation, ChatMessage } from '../types.ts';

const CONVERSATIONS_KEY = 'apriori_staff_conversations';

/**
 * Retrieves all conversations from localStorage, sorted by most recent.
 * @returns An array of conversations.
 */
export const getConversations = (): Conversation[] => {
    try {
        const data = localStorage.getItem(CONVERSATIONS_KEY);
        const conversations: Conversation[] = data ? JSON.parse(data) : [];
        // Sort by most recent createdAt timestamp
        return conversations.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    } catch (error) {
        console.error("Error reading conversations from localStorage:", error);
        return [];
    }
};

/**
 * Saves a complete list of conversations to localStorage.
 * @param conversations The array of conversations to save.
 */
const saveAllConversations = (conversations: Conversation[]): void => {
    try {
        localStorage.setItem(CONVERSATIONS_KEY, JSON.stringify(conversations));
    } catch (error)
        {
        console.error("Error saving conversations to localStorage:", error);
    }
};

/**
 * Creates or updates a conversation in the list.
 * @param conversationToSave The conversation object to save.
 */
export const saveConversation = (conversationToSave: Conversation): void => {
    // Get unsorted conversations to maintain original order for finding index
    const data = localStorage.getItem(CONVERSATIONS_KEY);
    const conversations: Conversation[] = data ? JSON.parse(data) : [];
    
    const index = conversations.findIndex(c => c.id === conversationToSave.id);

    if (index > -1) {
        conversations[index] = conversationToSave;
    } else {
        conversations.push(conversationToSave);
    }
    saveAllConversations(conversations);
};

/**
 * Deletes a conversation by its ID.
 * @param id The ID of the conversation to delete.
 */
export const deleteConversation = (id: string): void => {
    let conversations = getConversations();
    conversations = conversations.filter(c => c.id !== id);
    saveAllConversations(conversations);
};
