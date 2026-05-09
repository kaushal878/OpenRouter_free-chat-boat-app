export interface Message {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: number;
  files?: FileAttachment[];
  images?: GeneratedImage[];
  videos?: GeneratedVideo[];
}

export interface FileAttachment {
  id: string;
  name: string;
  type: string;
  size: number;
  content?: string;
}

export interface GeneratedImage {
  id: string;
  url: string;
  prompt: string;
  timestamp: number;
}

export interface GeneratedVideo {
  id: string;
  url: string;
  prompt: string;
  timestamp: number;
}

export interface Conversation {
  id: string;
  title: string;
  messages: Message[];
  model: string;
  createdAt: number;
  updatedAt: number;
  pinned?: boolean;
  favorite?: boolean;
  specialization?: string;
}

export interface Model {
  id: string;
  name: string;
  provider: string;
  context_length: number;
  pricing: {
    prompt: number;
    completion: number;
  };
  description?: string;
  architecture?: {
    modality?: string[];
    instruct_type?: string;
  };
  top_provider?: {
    context_length: number;
    max_completion_tokens: number;
    is_moderated: boolean;
  };
}

export type ModelSpecialization = 
  | 'technology'
  | 'image-builder'
  | 'video-builder'
  | 'research'
  | 'web-development'
  | 'news'
  | 'finance'
  | 'planning'
  | 'presentation'
  | 'coding'
  | 'writing'
  | 'analysis'
  | 'translation'
  | 'general';

export interface ModelCard extends Model {
  speed: number;
  accuracy: number;
  coding: number;
  reasoning: number;
  multilingual: number;
  vision: boolean;
  isFree: boolean;
  bestFor: string[];
  specialization: ModelSpecialization[];
  imageGeneration?: boolean;
  videoGeneration?: boolean;
}

export interface AppSettings {
  apiKey: string;
  theme: 'light' | 'dark' | 'system';
  language: 'en' | 'ne';
  fontSize: 'small' | 'medium' | 'large';
  streaming: boolean;
  contextLength: number;
  temperature: number;
  maxTokens: number;
  autoScroll: boolean;
  selectedSpecialization?: ModelSpecialization;
}

export interface ElectronAPI {
  getStoreValue: (key: string) => Promise<any>;
  setStoreValue: (key: string, value: any) => Promise<boolean>;
  deleteStoreValue: (key: string) => Promise<boolean>;
  minimizeWindow: () => Promise<void>;
  maximizeWindow: () => Promise<void>;
  closeWindow: () => Promise<void>;
  onNewChat: (callback: () => void) => void;
  onOpenSettings: (callback: () => void) => void;
  onOpenAbout: (callback: () => void) => void;
  removeListener: (channel: string, callback: () => void) => void;
}

declare global {
  interface Window {
    electronAPI: ElectronAPI;
  }
}
