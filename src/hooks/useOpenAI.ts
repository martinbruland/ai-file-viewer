import { useState } from "react";
import openai from "../services/openai";

const useOpenAI = () => {

    const [isLoading, setIsLoading] = useState<boolean>(false);

    const runDocumentAnalysis = async (text: string, language: string): Promise<{ data: string | null, error: string | null}> => {

        setIsLoading(true)

        const prompt = `
            You are an expert in analyzing text.

            Your task is to provide informative descriptions of the text you receive.

            The description must be in the specified language (defined as 'Language Code')

            Key information of interest:
                - Programming languages.
                - Frameworks.
                - Libraries.
            
            The description should be in this format:
                - Markdown format - use bold, italic, hightlights, strikethrough when natural.
                - No more than 100 words.
                - No first level header.
                - Start the description with pure text, followed by a list of key notes.
                - Do not include redundant notes.
        `;

        const input = `
            ## Document Content
            ${text}

            ## Language Code
            ${language}
        `;

        try {
            
            const completion = await openai.chat.completions.create({
                model: "gpt-4o-mini",
                messages: [
                    { role: "system", content: prompt },
                    { role: "user", content: input },
                ],
                store: false,
                max_tokens: 300,
            });

            const response = completion.choices[0].message.content;
            
            setIsLoading(false);
    
            return { data: response, error: null };
        
        } catch (error: unknown) {
        
            setIsLoading(false);
        
            if (error instanceof Error) {
                return { data: null, error: error.message };
            }
        
        }
        
        return { data: null, error: null };
    };

    return {
        isLoading,
        runDocumentAnalysis,
    }
}

export default useOpenAI;