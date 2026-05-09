import React, { useEffect } from 'react';
import { TitleBar } from './components/TitleBar';
import { Sidebar } from './components/Sidebar';
import { ChatArea } from './components/ChatArea';
import { ModelSelector } from './components/ModelSelector';
import { Settings } from './components/Settings';
import { useAppStore } from './store/appStore';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';
import { useElectron } from './hooks/useElectron';
import { useOpenRouter } from './hooks/useOpenRouter';
import { generateId } from './utils/helpers';
import { Menu, Sun, Moon, Coins } from 'lucide-react';

function App() {
  const {
    currentConversation,
    sidebarOpen,
    setSidebarOpen,
    settings,
    updateSetting,
    addConversation,
    setSettingsOpen,
  } = useAppStore();

  useKeyboardShortcuts();
  const { isElectron } = useElectron();
  const { isLoading: modelsLoading, tokenUsage } = useOpenRouter();

  useEffect(() => {
    // Apply theme
    if (settings.theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else if (settings.theme === 'light') {
      document.documentElement.classList.remove('dark');
    } else {
      // System theme
      if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    }
  }, [settings.theme]);

  useEffect(() => {
    // Create initial conversation if none exists
    if (!currentConversation) {
      const newConversation = {
        id: generateId(),
        title: 'New Chat',
        messages: [],
        model: settings.selectedModel || 'deepseek/deepseek-chat',
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };
      addConversation(newConversation);
    }
  }, [currentConversation, settings.selectedModel, addConversation]);

  const toggleTheme = () => {
    const newTheme = settings.theme === 'dark' ? 'light' : 'dark';
    updateSetting('theme', newTheme);
  };

  return (
    <div className="h-screen flex flex-col bg-gray-900 overflow-hidden">
      {/* API Key Warning Banner */}
      {!settings.apiKey && (
        <div className="bg-red-600 text-white px-3 py-1.5 text-xs flex items-center justify-between flex-shrink-0">
          <span>⚠️ API Key Required</span>
          <button
            onClick={() => setSettingsOpen(true)}
            className="px-2 py-0.5 bg-white text-red-600 rounded font-medium hover:bg-gray-100 transition-colors text-xs"
          >
            Set API Key
          </button>
        </div>
      )}

      {isElectron && <TitleBar />}

      {!isElectron && (
        <div className="h-10 bg-gray-800 border-b border-gray-700 flex items-center justify-between px-3 flex-shrink-0">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-1.5 hover:bg-gray-700 rounded transition-colors text-gray-400"
            >
              <Menu className="w-4 h-4" />
            </button>
            <span className="text-xs font-semibold text-gray-200">Open AI Hub</span>
          </div>
          <button
            onClick={toggleTheme}
            className="p-1.5 hover:bg-gray-700 rounded transition-colors text-gray-400"
          >
            {settings.theme === 'dark' ? (
              <Sun className="w-4 h-4" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </button>
        </div>
      )}

      <div className="flex-1 flex overflow-hidden">
        <Sidebar />

        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Header */}
          <div className="h-10 bg-gray-800 border-b border-gray-700 flex items-center justify-between px-3 flex-shrink-0">
            <div className="flex items-center gap-2">
              {!isElectron && (
                <button
                  onClick={() => setSidebarOpen(!sidebarOpen)}
                  className="p-1.5 hover:bg-gray-700 rounded transition-colors text-gray-400"
                >
                  <Menu className="w-4 h-4" />
                </button>
              )}
              <ModelSelector />
            </div>

            <div className="flex items-center gap-2 text-xs text-gray-400">
              {modelsLoading && (
                <span className="text-blue-400">Loading...</span>
              )}
              {!modelsLoading && (
                <span className="text-green-400">●</span>
              )}
              {tokenUsage && (
                <span className="text-gray-500 flex items-center gap-1">
                  <Coins className="w-3 h-3" />
                  {tokenUsage.totalTokens}
                </span>
              )}
            </div>
          </div>

          <ChatArea />
        </div>
      </div>

      <Settings />
    </div>
  );
}

export default App;
