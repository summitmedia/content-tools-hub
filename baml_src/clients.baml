client<llm> GPT35Client {
    provider baml-openai-chat
    options {
        model gpt-3.5-turbo-0125
        temperature 0
        api_key env.OPENAI_API_KEY
    }
} 

client<llm> GPT4Client {  
    provider baml-openai-chat
    options {
        model gpt-4-turbo
        temperature 0  
        api_key env.OPENAI_API_KEY
    }
}

client<llm> GPT4oClient {  
    provider baml-openai-chat
    options {
        model gpt-4o
        temperature 0.2  
        api_key env.OPENAI_API_KEY
    }
}
 