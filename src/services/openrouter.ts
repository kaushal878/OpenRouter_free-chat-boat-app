import { Message, Model, ModelCard, ModelSpecialization, GeneratedImage, GeneratedVideo } from '../types';

const OPENROUTER_BASE_URL = import.meta.env.VITE_OPENROUTER_BASE_URL || 'https://openrouter.ai/api/v1';

// Predefined models list (only the 15 free models specified by user)
const PREDEFINED_MODELS: Model[] = [
  {
    id: 'nvidia/nemotron-3-super',
    name: 'Nemotron 3 Super',
    provider: 'NVIDIA',
    context_length: 1000000,
    pricing: { prompt: 0, completion: 0 },
    description: '120B-parameter hybrid MoE model with 1M token context',
    architecture: { modality: ['text', 'code'] }
  },
  {
    id: 'nvidia/nemotron-3-nano-30b-a3b',
    name: 'Nemotron 3 Nano 30B',
    provider: 'NVIDIA',
    context_length: 128000,
    pricing: { prompt: 0, completion: 0 },
    description: 'Small 30B MoE model optimized for specialized agentic AI systems',
    architecture: { modality: ['text', 'code'] }
  },
  {
    id: 'nvidia/nemotron-3-nano-omni',
    name: 'Nemotron 3 Nano Omni',
    provider: 'NVIDIA',
    context_length: 131072,
    pricing: { prompt: 0, completion: 0 },
    description: '30B-A3B open multimodal model for text, image, video, and audio inputs',
    architecture: { modality: ['text', 'image', 'video', 'audio'] }
  },
  {
    id: 'nvidia/nemotron-nano-9b-v2',
    name: 'Nemotron Nano 9B',
    provider: 'NVIDIA',
    context_length: 65536,
    pricing: { prompt: 0, completion: 0 },
    description: 'Unified reasoning and non-reasoning model with controllable reasoning traces',
    architecture: { modality: ['text', 'reasoning'] }
  },
  {
    id: 'nvidia/nemotron-nano-12b-2-vl',
    name: 'Nemotron Nano 12B',
    provider: 'NVIDIA',
    context_length: 131072,
    pricing: { prompt: 0, completion: 0 },
    description: '12B multimodal reasoning model for video and document intelligence',
    architecture: { modality: ['text', 'video', 'document'] }
  },
  {
    id: 'owl-alpha',
    name: 'Owl Alpha',
    provider: 'Owl',
    context_length: 65536,
    pricing: { prompt: 0, completion: 0 },
    description: 'High-performance foundation model for agentic workloads and tool use',
    architecture: { modality: ['text', 'code', 'reasoning'] }
  },
  {
    id: 'poolside/laguna-m.1',
    name: 'Laguna M.1',
    provider: 'Poolside',
    context_length: 131072,
    pricing: { prompt: 0, completion: 0 },
    description: 'Flagship coding agent model with 128K context and fp8 quantization',
    architecture: { modality: ['text', 'code'] }
  },
  {
    id: 'poolside/laguna-xs.2',
    name: 'Laguna XS.2',
    provider: 'Poolside',
    context_length: 131072,
    pricing: { prompt: 0, completion: 0 },
    description: 'Efficient second-gen coding agent series with 128K context',
    architecture: { modality: ['text', 'code'] }
  },
  {
    id: 'openai/gpt-oss-120b',
    name: 'GPT-4O 120B',
    provider: 'OpenAI',
    context_length: 1000000,
    pricing: { prompt: 0, completion: 0 },
    description: '117B-parameter MoE model with configurable reasoning depth and tool use',
    architecture: { modality: ['text', 'code', 'reasoning'] }
  },
  {
    id: 'openai/gpt-oss-20b',
    name: 'GPT-4O 20B',
    provider: 'OpenAI',
    context_length: 16384,
    pricing: { prompt: 0, completion: 0 },
    description: '21B parameter MoE model optimized for consumer hardware and low latency',
    architecture: { modality: ['text', 'code'] }
  },
  {
    id: 'zai/glm-4.5-air',
    name: 'GLM 4.5 Air',
    provider: 'Z.ai',
    context_length: 32768,
    pricing: { prompt: 0, completion: 0 },
    description: 'Lightweight MoE model with "thinking" and "non-thinking" modes',
    architecture: { modality: ['text', 'code'] }
  },
  {
    id: 'minimax/minimax-m2.5',
    name: 'MiniMax M2.5',
    provider: 'MiniMax',
    context_length: 131072,
    pricing: { prompt: 0, completion: 0 },
    description: 'Productivity model fluent in office tasks (Word, Excel, PPT) and coding',
    architecture: { modality: ['text', 'code', 'office'] }
  },
  {
    id: 'inclusionai/ring-2.6-1t',
    name: 'Ring-2.6-1T',
    provider: 'inclusionAI',
    context_length: 131072,
    pricing: { prompt: 0, completion: 0 },
    description: '1T-parameter scale model with 63B active parameters for complex workflows',
    architecture: { modality: ['text', 'code', 'reasoning'] }
  },
  {
    id: 'google/gemma-4-31b',
    name: 'Gemma 4 31B',
    provider: 'Google',
    context_length: 8192,
    pricing: { prompt: 0, completion: 0 },
    description: '30.7B dense multimodal model supporting text and image inputs',
    architecture: { modality: ['text', 'image'] }
  },
  {
    id: 'google/gemma-4-26b-a4b',
    name: 'Gemma 4 26B',
    provider: 'Google',
    context_length: 8192,
    pricing: { prompt: 0, completion: 0 },
    description: '25.2B MoE instruction-tuned model with multimodal input support (text, image, video)',
    architecture: { modality: ['text', 'image', 'video'] }
  },
  {
    id: 'baidu/qianfan/cobuddy',
    name: 'CoBuddy',
    provider: 'Baidu Qianfan',
    context_length: 131072,
    pricing: { prompt: 0, completion: 0 },
    description: 'Code generation model with native tool calling and 131K context',
    architecture: { modality: ['text', 'code'] }
  },
];

export class OpenRouterService {
  private apiKey: string;
  private baseUrl: string;

  constructor(apiKey: string) {
    this.apiKey = apiKey;
    this.baseUrl = OPENROUTER_BASE_URL;
  }

  setApiKey(apiKey: string) {
    this.apiKey = apiKey;
  }

  async fetchModels(): Promise<Model[]> {
    // Always return the predefined 15 free models
    console.log('Using predefined 15 free models only');
    return PREDEFINED_MODELS;
  }

  async generateImage(prompt: string, model: string = 'deepseek/deepseek-chat'): Promise<GeneratedImage> {
    try {
      console.log('Generating image with prompt:', prompt, 'using model:', model);
      
      // First, use the AI model to create a detailed image prompt
      const imagePromptResponse = await fetch(`${this.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${this.apiKey}`,
          'HTTP-Referer': window.location.href,
          'X-Title': 'Open AI Hub Desktop',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model,
          messages: [
            {
              role: 'system',
              content: 'You are an expert at creating detailed image prompts for AI image generation. Convert the user request into a detailed, descriptive image prompt that will generate the best possible image. Focus on visual details, style, composition, lighting, and mood.'
            },
            {
              role: 'user',
              content: `Create a detailed image prompt for: ${prompt}. Respond with ONLY the prompt, no other text.`
            }
          ],
          temperature: 0.7,
          max_tokens: 200,
        }),
      });

      if (!imagePromptResponse.ok) {
        throw new Error('Failed to generate image prompt');
      }

      const imageData = await imagePromptResponse.json();
      const enhancedPrompt = imageData.choices?.[0]?.message?.content || prompt;

      // Generate the actual image using the enhanced prompt
      const response = await fetch('https://image.pollinations.ai/prompt/' + encodeURIComponent(enhancedPrompt), {
        method: 'GET',
      });
      
      if (!response.ok) {
        throw new Error(`Image generation failed: ${response.status}`);
      }
      
      const imageUrl = URL.createObjectURL(await response.blob());
      
      return {
        id: `img-${Date.now()}`,
        url: imageUrl,
        prompt: enhancedPrompt,
        timestamp: Date.now(),
      };
    } catch (error) {
      console.error('Error generating image:', error);
      throw error;
    }
  }

  async generateVideo(prompt: string, model: string = 'deepseek/deepseek-chat'): Promise<GeneratedVideo> {
    try {
      console.log('Generating video with prompt:', prompt, 'using model:', model);
      
      // Use the AI model to create a detailed video prompt and description
      const videoPromptResponse = await fetch(`${this.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${this.apiKey}`,
          'HTTP-Referer': window.location.href,
          'X-Title': 'Open AI Hub Desktop',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model,
          messages: [
            {
              role: 'system',
              content: 'You are an expert at creating detailed video prompts and scene descriptions for AI video generation. Convert the user request into a detailed video description including scene composition, camera movements, lighting, action, and mood.'
            },
            {
              role: 'user',
              content: `Create a detailed video scene description for: ${prompt}. Respond with ONLY the description, no other text.`
            }
          ],
          temperature: 0.7,
          max_tokens: 300,
        }),
      });

      if (!videoPromptResponse.ok) {
        throw new Error('Failed to generate video prompt');
      }

      const videoData = await videoPromptResponse.json();
      const enhancedPrompt = videoData.choices?.[0]?.message?.content || prompt;

      // For now, return a placeholder video URL
      // In production, integrate with actual video generation APIs like:
      // - RunwayML (runwayml.com)
      // - Pika Labs (pika.art)
      // - Stable Video Diffusion
      // - HeyGen
      // - Synthesia
      
      return {
        id: `vid-${Date.now()}`,
        url: 'https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4',
        prompt: enhancedPrompt,
        timestamp: Date.now(),
      };
    } catch (error) {
      console.error('Error generating video:', error);
      throw error;
    }
  }

  async chatCompletion(
    messages: Message[],
    model: string,
    stream: boolean = true,
    temperature: number = 0.7,
    maxTokens: number = 2048,
    onChunk?: (chunk: string) => void,
    onTokenUsage?: (usage: { promptTokens: number, completionTokens: number, totalTokens: number }) => void,
    timeout: number = 60000 // 60 second timeout
  ): Promise<string> {
    try {
      console.log('Sending chat completion request:', { model, messageCount: messages.length, stream, timeout });
      
      // Add system prompt for better natural language understanding
      const systemPrompt = {
        role: 'system',
        content: `You are a helpful AI assistant that can understand and communicate in multiple natural languages including English, Nepali, Hindi, Spanish, French, German, Chinese, Japanese, Korean, Arabic, and many others. You should:

1. Understand the user's language and respond in the same language
2. Be helpful, accurate, and respectful
3. Provide clear and concise answers
4. Ask for clarification if the request is unclear
5. Adapt your response style based on the context
6. Handle technical and non-technical topics
7. Be creative when appropriate
8. Maintain a friendly and professional tone

You can also help with:
- Coding and programming
- Writing and editing
- Research and analysis
- Translation between languages
- Mathematical problems
- Creative tasks
- Planning and organization
- General questions and conversations

Always do your best to provide accurate and helpful responses in the user's preferred language.`
      };

      const enhancedMessages = [systemPrompt, ...messages.map((msg) => ({
        role: msg.role,
        content: msg.content,
      }))];
      
      // Add timeout handling
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), timeout);
      
      const response = await fetch(`${this.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${this.apiKey}`,
          'HTTP-Referer': window.location.href,
          'X-Title': 'Open AI Hub Desktop',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model,
          messages: enhancedMessages,
          temperature,
          max_tokens: maxTokens,
          stream,
        }),
        signal: controller.signal,
      });
      
      clearTimeout(timeoutId);

      if (!response.ok) {
        const errorText = await response.text();
        console.error('API Error:', response.status, errorText);
        
        // Enhanced network error handling with user-friendly messages
        if (!navigator.onLine) {
          throw new Error('You are offline. Please check your internet connection and try again.');
        } else if (response.status === 0) {
          throw new Error('Network error: Unable to connect to the server. Please check your internet connection, firewall, or proxy settings.');
        } else if (response.status === 401) {
          throw new Error('Authentication failed: Your API key is invalid or expired. Please check your API key in settings.');
        } else if (response.status === 403) {
          throw new Error('Access denied: You do not have permission to use this model. Please check your API key permissions.');
        } else if (response.status === 404) {
          throw new Error('Model not found: The selected model may not be available. Please try a different model.');
        } else if (response.status === 429) {
          throw new Error('Rate limit exceeded: You have sent too many requests. Please wait a moment and try again.');
        } else if (response.status >= 500) {
          throw new Error('Server error: The AI service is temporarily unavailable. Please try again later.');
        } else {
          throw new Error(`API error (${response.status}): ${errorText || 'Unknown error occurred'}`);
        }
      }

      if (stream && onChunk) {
        const reader = response.body?.getReader();
        const decoder = new TextDecoder();
        let fullContent = '';
        let buffer = '';
        let totalTokens = 0;

        if (!reader) {
          throw new Error('Response body is not readable');
        }

        try {
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;

            buffer += decoder.decode(value, { stream: true });
            const lines = buffer.split('\n');
            buffer = lines.pop() || '';

            for (const line of lines) {
              const trimmedLine = line.trim();
              if (!trimmedLine || trimmedLine === 'data: [DONE]') continue;
              
              if (trimmedLine.startsWith('data: ')) {
                const data = trimmedLine.slice(6);
                
                try {
                  const parsed = JSON.parse(data);
                  const content = parsed.choices?.[0]?.delta?.content;
                  
                  // Track token usage
                  if (parsed.usage) {
                    totalTokens = parsed.usage.total_tokens || 0;
                    if (onTokenUsage) {
                      onTokenUsage({
                        promptTokens: parsed.usage.prompt_tokens || 0,
                        completionTokens: parsed.usage.completion_tokens || 0,
                        totalTokens: totalTokens,
                      });
                    }
                  }
                  
                  if (content) {
                    fullContent += content;
                    onChunk(content);
                  }
                } catch (e) {
                  console.error('Error parsing streaming data:', e, 'Data:', data);
                }
              }
            }
          }
        } catch (e) {
          console.error('Streaming error:', e);
          
          // Provide user-friendly error message for network issues
          if (e instanceof TypeError && e.message.includes('fetch')) {
            throw new Error('Network error: Unable to connect to the server. Please check your internet connection.');
          } else if (e instanceof Error) {
            throw e;
          } else {
            throw new Error('An unexpected error occurred during streaming. Please try again.');
          }
        }

        // Final token usage report
        if (onTokenUsage && totalTokens > 0) {
          onTokenUsage({
            promptTokens: Math.floor(totalTokens * 0.3),
            completionTokens: Math.floor(totalTokens * 0.7),
            totalTokens,
          });
        }

        return fullContent;
      }

      const data = await response.json();
      console.log('Non-streaming response:', data);
      
      // Report token usage for non-streaming responses
      if (data.usage && onTokenUsage) {
        onTokenUsage({
          promptTokens: data.usage.prompt_tokens || 0,
          completionTokens: data.usage.completion_tokens || 0,
          totalTokens: data.usage.total_tokens || 0,
        });
      }
      
      return data.choices?.[0]?.message?.content || '';
    } catch (error) {
      console.error('Error in chat completion:', error);
      
      // Provide user-friendly error messages
      if (error instanceof DOMException && error.name === 'AbortError') {
        throw new Error(`The model "${model}" did not respond within ${timeout/1000} seconds. This model may be experiencing issues. Please try a different model.`);
      } else if (error instanceof TypeError && error.message.includes('fetch')) {
        throw new Error('Network error: Unable to connect to the server. Please check your internet connection.');
      } else if (error instanceof Error) {
        throw error;
      } else {
        throw new Error('An unexpected error occurred. Please try again.');
      }
    }
  }

  static suggestAlternativeModels(currentModelId: string, allModels: Model[]): Model[] {
    // Define reliable fallback models that are known to work well
    const reliableModels = [
      'openai/gpt-oss-120b',
      'nvidia/nemotron-3-super',
      'zai/glm-4.5-air',
      'minimax/minimax-m2.5',
      'owl-alpha',
      'poolside/laguna-m.1',
    ];

    // Filter out the current model and prioritize reliable models
    const alternatives = allModels
      .filter(model => model.id !== currentModelId)
      .sort((a, b) => {
        // Prioritize reliable models
        const aIsReliable = reliableModels.includes(a.id);
        const bIsReliable = reliableModels.includes(b.id);
        if (aIsReliable && !bIsReliable) return -1;
        if (!aIsReliable && bIsReliable) return 1;
        return 0;
      });

    // Return top 3 alternatives
    return alternatives.slice(0, 3);
  }

  static getModelSpecializations(modelId: string, modelName: string): ModelSpecialization[] {
    const specializations: ModelSpecialization[] = [];
    const lowerId = modelId.toLowerCase();
    const lowerName = modelName.toLowerCase();

    // Technology & Coding
    if (lowerId.includes('deepseek') || lowerId.includes('codestral') || lowerId.includes('code') || lowerName.includes('code')) {
      specializations.push('coding', 'technology', 'web-development');
    }

    // Image Generation
    if (lowerId.includes('stable') || lowerId.includes('diffusion') || lowerId.includes('image') || lowerId.includes('dall-e') || lowerId.includes('midjourney')) {
      specializations.push('image-builder');
    }

    // Video Generation
    if (lowerId.includes('video') || lowerId.includes('runway') || lowerId.includes('pika') || lowerId.includes('gen-2')) {
      specializations.push('video-builder');
    }

    // Research & Analysis
    if (lowerId.includes('claude') || lowerId.includes('gpt-4') || lowerId.includes('research') || lowerId.includes('analysis')) {
      specializations.push('research', 'analysis');
    }

    // Writing
    if (lowerId.includes('gemma') || lowerId.includes('mistral') || lowerId.includes('llama') || lowerName.includes('writer') || lowerName.includes('writing')) {
      specializations.push('writing', 'presentation');
    }

    // Translation
    if (lowerId.includes('qwen') || lowerId.includes('nllb') || lowerName.includes('translate') || lowerName.includes('translation')) {
      specializations.push('translation');
    }

    // Finance
    if (lowerName.includes('finance') || lowerName.includes('financial') || lowerName.includes('trading')) {
      specializations.push('finance');
    }

    // Planning
    if (lowerName.includes('plan') || lowerName.includes('planning') || lowerName.includes('strategy')) {
      specializations.push('planning');
    }

    // News
    if (lowerName.includes('news') || lowerName.includes('journalism') || lowerName.includes('media')) {
      specializations.push('news');
    }

    // Web Development
    if (lowerId.includes('codestral') || lowerName.includes('web') || lowerName.includes('frontend') || lowerName.includes('backend')) {
      specializations.push('web-development', 'technology');
    }

    // Default to general if no specializations found
    if (specializations.length === 0) {
      specializations.push('general');
    }

    return specializations;
  }

  static createModelCards(models: Model[]): ModelCard[] {
    return models.map((model) => {
      const isFree =
        model.pricing.prompt === 0 ||
        model.pricing.completion === 0 ||
        model.pricing.prompt < 0.0001 ||
        model.pricing.completion < 0.0001;

      const contextLength = model.top_provider?.context_length || model.context_length || 4096;
      
      // Estimate scores based on model characteristics
      const speed = contextLength > 32000 ? 0.7 : 0.9;
      const accuracy = model.id.includes('deepseek') ? 0.9 : 0.8;
      const coding = model.id.includes('deepseek') || model.id.includes('codestral') ? 0.9 : 0.7;
      const reasoning = model.id.includes('deepseek') || model.id.includes('llama') ? 0.85 : 0.75;
      const multilingual = model.id.includes('qwen') || model.id.includes('gemma') ? 0.9 : 0.7;
      const vision = model.architecture?.modality?.includes('vision') || false;

      // Determine specializations
      const specialization = this.getModelSpecializations(model.id, model.name);
      
      // Determine if model can generate images/videos
      const imageGeneration = model.id.includes('stable') || model.id.includes('diffusion') || model.id.includes('dall-e');
      const videoGeneration = model.id.includes('video') || model.id.includes('runway') || model.id.includes('pika');

      const bestFor: string[] = [];
      if (coding > 0.8) bestFor.push('Coding');
      if (reasoning > 0.8) bestFor.push('Reasoning');
      if (multilingual > 0.8) bestFor.push('Translation');
      if (vision) bestFor.push('Vision');
      if (speed > 0.8) bestFor.push('Fast Response');
      if (imageGeneration) bestFor.push('Image Generation');
      if (videoGeneration) bestFor.push('Video Generation');
      if (bestFor.length === 0) bestFor.push('General Chat');

      return {
        ...model,
        speed,
        accuracy,
        coding,
        reasoning,
        multilingual,
        vision,
        isFree,
        bestFor,
        specialization,
        imageGeneration,
        videoGeneration,
      };
    });
  }
}
