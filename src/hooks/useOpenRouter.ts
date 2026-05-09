import { useState, useEffect, useCallback } from 'react';
import { OpenRouterService } from '../services/openrouter';
import { useAppStore } from '../store/appStore';
import { Message, GeneratedImage, GeneratedVideo } from '../types';

export function useOpenRouter() {
  const { settings, setModels, setModelCards, setSelectedModel, selectedModel, models } = useAppStore();
  const [service, setService] = useState<OpenRouterService | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [tokenUsage, setTokenUsage] = useState<{ promptTokens: number; completionTokens: number; totalTokens: number } | null>(null);

  useEffect(() => {
    if (settings.apiKey) {
      const newService = new OpenRouterService(settings.apiKey);
      setService(newService);
      fetchModels(newService);
    }
  }, [settings.apiKey]);

  const fetchModels = async (svc?: OpenRouterService) => {
    const currentService = svc || service;
    if (!currentService) return;

    setIsLoading(true);
    setError(null);

    try {
      const models = await currentService.fetchModels();
      const modelCards = OpenRouterService.createModelCards(models);

      setModels(models);
      setModelCards(modelCards);

      // Set default model if not already set
      if (!selectedModel && modelCards.length > 0) {
        setSelectedModel(modelCards[0].id);
      }
    } catch (err) {
      setError('Failed to fetch models');
      console.error('Error fetching models:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const sendMessage = useCallback(async (
    messages: Message[],
    onChunk?: (chunk: string) => void
  ): Promise<string> => {
    if (!service) {
      throw new Error('OpenRouter service not initialized. Please set your API key in Settings.');
    }

    if (!settings.apiKey) {
      throw new Error('API key is required. Please set your OpenRouter API key in Settings.');
    }

    try {
      setTokenUsage(null);
      const response = await service.chatCompletion(
        messages,
        selectedModel,
        settings.streaming,
        settings.temperature,
        settings.maxTokens,
        onChunk,
        (usage) => {
          setTokenUsage(usage);
        }
      );

      return response;
    } catch (err: any) {
      console.error('Error in sendMessage:', err);
      if (err.message) {
        throw err;
      }
      throw new Error('Failed to send message. Please check your API key and connection.');
    }
  }, [service, selectedModel, settings]);

  const generateImage = useCallback(async (
    prompt: string,
    model?: string
  ): Promise<GeneratedImage> => {
    if (!service) {
      throw new Error('OpenRouter service not initialized. Please set your API key in Settings.');
    }

    try {
      const image = await service.generateImage(prompt, model);
      return image;
    } catch (err: any) {
      console.error('Error generating image:', err);
      throw new Error(`Failed to generate image: ${err.message || 'Please try again.'}`);
    }
  }, [service]);

  const generateVideo = useCallback(async (
    prompt: string,
    model?: string
  ): Promise<GeneratedVideo> => {
    if (!service) {
      throw new Error('OpenRouter service not initialized. Please set your API key in Settings.');
    }

    try {
      const video = await service.generateVideo(prompt, model);
      return video;
    } catch (err: any) {
      console.error('Error generating video:', err);
      throw new Error(`Failed to generate video: ${err.message || 'Please try again.'}`);
    }
  }, [service]);

  const updateApiKey = (apiKey: string) => {
    if (service) {
      service.setApiKey(apiKey);
    }
  };

  return {
    isLoading,
    error,
    sendMessage,
    generateImage,
    generateVideo,
    fetchModels,
    updateApiKey,
    selectedModel,
    tokenUsage,
    models,
  };
}
