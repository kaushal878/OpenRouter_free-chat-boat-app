import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Conversation, Message, Model, ModelCard, AppSettings } from '../types';

interface AppState {
  // Conversations
  conversations: Conversation[];
  currentConversation: Conversation | null;
  
  // Models
  models: Model[];
  selectedModel: string;
  modelCards: ModelCard[];
  
  // Settings
  settings: AppSettings;
  
  // UI State
  sidebarOpen: boolean;
  settingsOpen: boolean;
  isLoading: boolean;
  isGenerating: boolean;
  
  // Actions
  setConversations: (conversations: Conversation[]) => void;
  setCurrentConversation: (conversation: Conversation | null) => void;
  addConversation: (conversation: Conversation) => void;
  updateConversation: (id: string, updates: Partial<Conversation>) => void;
  deleteConversation: (id: string) => void;
  
  setModels: (models: Model[]) => void;
  setSelectedModel: (model: string) => void;
  setModelCards: (cards: ModelCard[]) => void;
  
  setSettings: (settings: AppSettings) => void;
  updateSetting: <K extends keyof AppSettings>(key: K, value: AppSettings[K]) => void;
  
  setSidebarOpen: (open: boolean) => void;
  setSettingsOpen: (open: boolean) => void;
  setIsLoading: (loading: boolean) => void;
  setIsGenerating: (generating: boolean) => void;
  
  addMessage: (conversationId: string, message: Message) => void;
  updateLastMessage: (conversationId: string, content: string) => void;
}

const defaultSettings: AppSettings = {
  apiKey: '',
  theme: 'dark',
  language: 'en',
  fontSize: 'medium',
  streaming: true,
  contextLength: 4096,
  temperature: 0.7,
  maxTokens: 2048,
  autoScroll: true,
  selectedSpecialization: undefined,
};

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      // Initial state
      conversations: [],
      currentConversation: null,
      models: [],
      selectedModel: 'deepseek/deepseek-chat',
      modelCards: [],
      settings: defaultSettings,
      sidebarOpen: true,
      settingsOpen: false,
      isLoading: false,
      isGenerating: false,
      
      // Conversation actions
      setConversations: (conversations) => set({ conversations }),
      
      setCurrentConversation: (conversation) => set({ currentConversation: conversation }),
      
      addConversation: (conversation) => set((state) => ({
        conversations: [conversation, ...state.conversations],
        currentConversation: conversation,
      })),
      
      updateConversation: (id, updates) => set((state) => ({
        conversations: state.conversations.map((conv) =>
          conv.id === id ? { ...conv, ...updates, updatedAt: Date.now() } : conv
        ),
        currentConversation:
          state.currentConversation?.id === id
            ? { ...state.currentConversation, ...updates, updatedAt: Date.now() }
            : state.currentConversation,
      })),
      
      deleteConversation: (id) => set((state) => ({
        conversations: state.conversations.filter((conv) => conv.id !== id),
        currentConversation:
          state.currentConversation?.id === id ? null : state.currentConversation,
      })),
      
      // Model actions
      setModels: (models) => set({ models }),
      
      setSelectedModel: (model) => set({ selectedModel: model }),
      
      setModelCards: (cards) => set({ modelCards: cards }),
      
      // Settings actions
      setSettings: (settings) => set({ settings }),
      
      updateSetting: (key, value) => set((state) => ({
        settings: { ...state.settings, [key]: value },
      })),
      
      // UI actions
      setSidebarOpen: (open) => set({ sidebarOpen: open }),
      
      setSettingsOpen: (open) => set({ settingsOpen: open }),
      
      setIsLoading: (loading) => set({ isLoading: loading }),
      
      setIsGenerating: (generating) => set({ isGenerating: generating }),
      
      // Message actions
      addMessage: (conversationId, message) => set((state) => ({
        conversations: state.conversations.map((conv) =>
          conv.id === conversationId
            ? { ...conv, messages: [...conv.messages, message], updatedAt: Date.now() }
            : conv
        ),
        currentConversation:
          state.currentConversation?.id === conversationId
            ? { ...state.currentConversation, messages: [...state.currentConversation.messages, message], updatedAt: Date.now() }
            : state.currentConversation,
      })),
      
      updateLastMessage: (conversationId, content) => set((state) => ({
        conversations: state.conversations.map((conv) => {
          if (conv.id === conversationId && conv.messages.length > 0) {
            const lastMessage = conv.messages[conv.messages.length - 1];
            return {
              ...conv,
              messages: [
                ...conv.messages.slice(0, -1),
                { ...lastMessage, content },
              ],
              updatedAt: Date.now(),
            };
          }
          return conv;
        }),
        currentConversation:
          state.currentConversation?.id === conversationId &&
          state.currentConversation.messages.length > 0
            ? {
                ...state.currentConversation,
                messages: [
                  ...state.currentConversation.messages.slice(0, -1),
                  {
                    ...state.currentConversation.messages[
                      state.currentConversation.messages.length - 1
                    ],
                    content,
                  },
                ],
                updatedAt: Date.now(),
              }
            : state.currentConversation,
      })),
    }),
    {
      name: 'open-ai-hub-storage',
      partialize: (state) => ({
        conversations: state.conversations,
        settings: state.settings,
        selectedModel: state.selectedModel,
      }),
    }
  )
);
