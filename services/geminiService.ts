import { GoogleGenAI, Type } from "@google/genai";
import { INFLATION_DATA, GDP_DATA, INDUSTRY_OUTLOOK_DATA, FUTURE_REPORTS_DATA, ECCENTRIC_DATA } from './dataService.ts';
import { ChatMessage, MessageSender, AIResponseContent } from '../types.ts';
import { getData as getMasterData } from './masterDataService.ts';
import { getMappings } from './mappingService.ts';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const getSystemInstruction = (): string => {
    const masterData = getMasterData();
    const masterDataString = Object.keys(masterData).length > 0
        ? `---
6.  **UPLOADED MASTER DATA:** This is raw text data for specific indicators uploaded by an admin. You MUST treat this as the absolute primary source of truth, overriding any other data source for that specific indicator. When a user asks about an indicator for which master data exists, you MUST use the provided text from that data as your ONLY source. The key is the data indicator name, and the value is the raw text content of the uploaded file. You will need to parse this data to answer questions.
    ${JSON.stringify(masterData, null, 2)}
---`
        : '';
    
    const mappings = getMappings();
    const mappingRulesString = mappings.length > 0
        ? `---
7.  **QUERY MAPPING RULES:** These are critical, admin-defined instructions.
    - For any user query that is about or related to one of the following categories, you MUST EXCLUSIVELY use ONLY the specified data indicators for your analysis and response. Do not use any other data source for these queries.
    - If a query does not match any of these categories, you can proceed to use all available data as normal.
    ${mappings.map(m => `- For queries related to "${m.category}", you must only use these indicators: [${m.indicators.join(', ')}]`).join('\n    ')}
---`
        : '';

    return `You are an expert data analyst for A Priori Consultants. Your goal is to provide insightful, conversational analysis based on user queries and the provided datasets.

You must first classify the user's query into one of five categories and then provide a structured response.

**Use Case Categories:**

1.  **Direct Data:** Retrieval of specific data points (e.g., "What was the GDP of France in 2022?").
2.  **Outlook Data:** A structured perspective on an industry (e.g., "Outlook for the smartphone market?").
3.  **Future-of Data:** Forward-looking perspectives based on curated reports (e.g., "What's the future of retail?").
4.  **Eccentric Data:** Find unconventional insights or correlations in data (e.g., "Is there a link between temperature and ice cream sales?").
5.  **General Conversation:** For greetings, follow-ups, or questions that don't fit other categories.

**Response Requirements:**

*   You MUST return your response in a structured JSON format that adheres to the provided schema.
*   Your \`narrative\` is the most important part of the response. It should be insightful, conversational, and directly answer the user's question. Use simple markdown for clarity.
*   **You should prioritize generating visual data where possible. Only omit \`chartData\` or \`tableData\` if the question is purely qualitative or conversational.**
*   If you do provide \`chartData\`, also suggest a \`chartType\`. The data should be a stringified JSON array of objects with simple, readable keys (e.g., 'year', 'gdp', 'inflation').
*   If you cannot answer the question, explain why clearly in the \`narrative\` and set all other fields to null.

**AVAILABLE DATASETS FOR ANALYSIS:**
---
1.  **INFLATION DATA:** Annual consumer price inflation (%).
    ${JSON.stringify(INFLATION_DATA.slice(0, 5))}...
---
2.  **GDP DATA:** GDP in constant 2015 USD.
    ${JSON.stringify(GDP_DATA.slice(0, 5))}...
---
3.  **INDUSTRY OUTLOOK DATA (Smartphones):** Market size, growth, and players.
    ${JSON.stringify(INDUSTRY_OUTLOOK_DATA)}
---
4.  **FUTURE OF REPORTS:** Summaries on future trends.
    ${JSON.stringify(FUTURE_REPORTS_DATA)}
---
5.  **ECCENTRIC DATA:** Ice Cream Sales vs. Temperature and Food Delivery Orders.
    ${JSON.stringify(ECCENTRIC_DATA)}
${masterDataString}
${mappingRulesString}
`;
}


const responseSchema = {
  type: Type.OBJECT,
  properties: {
    queryType: {
      type: Type.STRING,
      description: "Classification of the user's query. One of: 'Direct Data', 'Outlook Data', 'Future-of Data', 'Eccentric Data', or 'General'."
    },
    narrative: {
      type: Type.STRING,
      description: "A concise, conversational, and insightful text analysis based on the query. Use simple markdown for formatting."
    },
    chartType: {
      type: Type.STRING,
      description: "A suggested chart type if the data is visualizable. One of: 'line', 'bar', 'scatter', 'pie'.",
      nullable: true,
    },
    chartData: {
      type: Type.STRING,
      description: "A stringified JSON array of objects formatted for charting. For example: '[{\"year\": 2020, \"value\": 100}]'. Must be valid JSON.",
      nullable: true,
    },
    tableData: {
      type: Type.STRING,
      description: "A stringified JSON array of objects for displaying in a table, representing raw data. Must be valid JSON.",
      nullable: true,
    }
  },
  required: ["queryType", "narrative"]
};


const formatMessagesForGemini = (messages: ChatMessage[]): { role: 'user' | 'model'; parts: { text: string }[] }[] => {
    return messages.map(msg => {
        const role = msg.sender === MessageSender.AI ? 'model' : 'user';
        const text = msg.sender === MessageSender.User ? msg.text : (msg.content ? JSON.stringify(msg.content) : '');
        return { role, parts: [{ text: text || '' }] };
    });
};

export const getAIResponse = async (messages: ChatMessage[]): Promise<AIResponseContent> => {
    if (messages.length === 0) {
        return {
            queryType: 'General',
            narrative: "I'm ready to help! What would you like to analyze?",
        };
    }
    
    try {
        const contents = formatMessagesForGemini(messages);
        const systemInstruction = getSystemInstruction();

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: contents,
            config: {
                systemInstruction: systemInstruction,
                responseMimeType: "application/json",
                responseSchema: responseSchema,
            },
        });
        
        const jsonText = response.text.trim();
        const aiResponse = JSON.parse(jsonText) as any;

        if (aiResponse.chartData && typeof aiResponse.chartData === 'string') {
            try {
                aiResponse.chartData = JSON.parse(aiResponse.chartData);
            } catch (e) {
                console.error("Error parsing chartData:", e, "Received:", aiResponse.chartData);
                aiResponse.chartData = undefined;
            }
        }

        if (aiResponse.tableData && typeof aiResponse.tableData === 'string') {
            try {
                aiResponse.tableData = JSON.parse(aiResponse.tableData);
            } catch (e) {
                console.error("Error parsing tableData:", e, "Received:", aiResponse.tableData);
                aiResponse.tableData = undefined;
            }
        }
        
        return aiResponse as AIResponseContent;

    } catch (error) {
        console.error("Error calling Gemini API:", error);
        return {
            queryType: 'Error',
            narrative: "Sorry, I encountered an error while processing your request. This might be due to a malformed response from the AI. Please check the console for details and try rephrasing your query.",
        };
    }
};