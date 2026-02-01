import OpenAI, { ClientOptions } from "openai";

const apiKey = import.meta.env.VITE_OPENAI_API_KEY;

var openAIOptions: ClientOptions = {
    apiKey: apiKey,
    dangerouslyAllowBrowser: true,
}

const openai = new OpenAI(openAIOptions);

export default openai;