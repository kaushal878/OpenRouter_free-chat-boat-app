export const translations = {
  en: {
    // App
    appName: 'Open AI Hub Desktop',
    newChat: 'New Chat',
    search: 'Search',
    settings: 'Settings',
    
    // Sidebar
    conversations: 'Conversations',
    favorites: 'Favorites',
    pinned: 'Pinned',
    recent: 'Recent',
    
    // Chat
    sendMessage: 'Send message',
    stopGeneration: 'Stop generation',
    regenerate: 'Regenerate',
    copy: 'Copy',
    delete: 'Delete',
    export: 'Export',
    download: 'Download',
    thinking: 'AI is thinking...',
    
    // Models
    selectModel: 'Select Model',
    freeModels: 'Free Models',
    allModels: 'All Models',
    searchModels: 'Search models...',
    
    // Settings
    apiKey: 'API Key',
    theme: 'Theme',
    language: 'Language',
    fontSize: 'Font Size',
    streaming: 'Streaming',
    contextLength: 'Context Length',
    temperature: 'Temperature',
    maxTokens: 'Max Tokens',
    autoScroll: 'Auto Scroll',
    
    // Themes
    light: 'Light',
    dark: 'Dark',
    system: 'System',
    
    // Font sizes
    small: 'Small',
    medium: 'Medium',
    large: 'Large',
    
    // Model cards
    provider: 'Provider',
    context: 'Context',
    speed: 'Speed',
    accuracy: 'Accuracy',
    coding: 'Coding',
    reasoning: 'Reasoning',
    multilingual: 'Multilingual',
    vision: 'Vision',
    bestFor: 'Best For',
    free: 'Free',
    paid: 'Paid',
    
    // Messages
    welcome: 'Welcome to Open AI Hub Desktop',
    welcomeDesc: 'Start a new conversation or select an existing one',
    typeMessage: 'Type your message...',
    uploadFile: 'Upload file',
    uploadImage: 'Upload image',
    
    // Actions
    save: 'Save',
    cancel: 'Cancel',
    clear: 'Clear',
    confirm: 'Confirm',
    
    // Errors
    error: 'Error',
    apiKeyRequired: 'API Key is required',
    networkError: 'Network error occurred',
    invalidResponse: 'Invalid response from server',
  },
  ne: {
    // App
    appName: 'Open AI Hub डेस्कटप',
    newChat: 'नयाँ च्याट',
    search: 'खोज्नुहोस्',
    settings: 'सेटिङ',
    
    // Sidebar
    conversations: 'वार्ताहरू',
    favorites: 'मनपर्ने',
    pinned: 'पिन गरिएको',
    recent: 'हालैको',
    
    // Chat
    sendMessage: 'सन्देश पठाउनुहोस्',
    stopGeneration: 'उत्पादन रोक्नुहोस्',
    regenerate: 'पुनः उत्पन्न गर्नुहोस्',
    copy: 'प्रतिलिपि गर्नुहोस्',
    delete: 'मेटाउनुहोस्',
    export: 'निर्यात गर्नुहोस्',
    download: 'डाउनलोड गर्नुहोस्',
    thinking: 'AI सोच्दै छ...',
    
    // Models
    selectModel: 'मोडेल चयन गर्नुहोस्',
    freeModels: 'निःशुल्क मोडेलहरू',
    allModels: 'सबै मोडेलहरू',
    searchModels: 'मोडेलहरू खोज्नुहोस्...',
    
    // Settings
    apiKey: 'API कुञ्जी',
    theme: 'विषयवस्तु',
    language: 'भाषा',
    fontSize: 'फन्ट साइज',
    streaming: 'स्ट्रिमिङ',
    contextLength: 'सन्दर्भ लम्बाइ',
    temperature: 'तापक्रम',
    maxTokens: 'अधिकतम टोकन',
    autoScroll: 'स्वतः स्क्रोल',
    
    // Themes
    light: 'उज्यालो',
    dark: 'गाढा',
    system: 'प्रणाली',
    
    // Font sizes
    small: 'सानो',
    medium: 'मध्यम',
    large: 'ठूलो',
    
    // Model cards
    provider: 'प्रदायक',
    context: 'सन्दर्भ',
    speed: 'गति',
    accuracy: 'सटीकता',
    coding: 'कोडिङ',
    reasoning: 'तर्क',
    multilingual: 'बहुभाषिक',
    vision: 'दृष्टि',
    bestFor: 'सबैभन्दा राम्रो',
    free: 'निःशुल्क',
    paid: 'भुक्तानी',
    
    // Messages
    welcome: 'Open AI Hub डेस्कटपमा स्वागत छ',
    welcomeDesc: 'नयाँ वार्ता सुरु गर्नुहोस् वा अवस्थित एक चयन गर्नुहोस्',
    typeMessage: 'तपाईंको सन्देश टाइप गर्नुहोस्...',
    uploadFile: 'फाइल अपलोड गर्नुहोस्',
    uploadImage: 'तस्बिर अपलोड गर्नुहोस्',
    
    // Actions
    save: 'बचत गर्नुहोस्',
    cancel: 'रद्द गर्नुहोस्',
    clear: 'मेटाउनुहोस्',
    confirm: 'पुष्टि गर्नुहोस्',
    
    // Errors
    error: 'त्रुटि',
    apiKeyRequired: 'API कुञ्जी आवश्यक छ',
    networkError: 'नेटवर्क त्रुटि भयो',
    invalidResponse: 'सर्भरबाट अवैध प्रतिक्रिया',
  },
};

export type Language = keyof typeof translations;
export type TranslationKey = keyof typeof translations.en;

export function t(key: TranslationKey, language: Language = 'en'): string {
  return translations[language][key] || translations.en[key] || key;
}
