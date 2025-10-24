import { GoogleGenAI } from "@google/genai";
import type { Market, Portfolio } from '../types';

const getApiKey = () => {
    // In a real app, you would have a more robust way to handle the API key.
    // For this example, we are using the environment variable as per the instructions.
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
        throw new Error("API_KEY environment variable not set");
    }
    return apiKey;
};

export const getMarketInsights = async (markets: Market[], portfolio: Portfolio): Promise<string> => {
    try {
        const ai = new GoogleGenAI({ apiKey: getApiKey() });
        const prompt = `
            You are an expert crypto and financial market analyst for Polymarket.
            Based on the following market data and user portfolio, provide 3-5 concise, actionable insights.
            Focus on potential opportunities, risks, and diversification strategies.
            Format your response as a markdown bulleted list. Each insight should be bolded.

            Market Data:
            ${JSON.stringify(markets.map(m => ({ title: m.title, category: m.category, outcomes: m.outcomes })), null, 2)}

            User Portfolio:
            ${JSON.stringify(portfolio, null, 2)}
        `;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });

        return response.text;

    } catch (error) {
        console.error("Error fetching insights from Gemini API:", error);
        return "There was an error generating insights. Please try again later.";
    }
};
