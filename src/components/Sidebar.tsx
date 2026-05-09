import React, { useState } from 'react';
import { Plus, Search, Settings, Trash2, Star, Pin, MessageSquare } from 'lucide-react';
import { useAppStore } from '../store/appStore';
import { generateId, formatTimestamp } from '../utils/helpers';
import { t, Language } from '../services/i18n';

export function Sidebar() {
  const {
    conversations,
    currentConversation,
    sidebarOpen,
    setCurrentConversation,
    addConversation,
    deleteConversation,
    updateConversation,
    setSettingsOpen,
    settings,
  } = useAppStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<'all' | 'favorites' | 'pinned'>('all');

  const handleNewChat = () => {
    const newConversation = {
      id: generateId(),
      title: 'New Chat',
      messages: [],
      model: settings.selectedModel || 'deepseek/deepseek-chat',
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    addConversation(newConversation);
  };

  const handleDeleteConversation = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (confirm('Are you sure you want to delete this conversation?')) {
      deleteConversation(id);
    }
  };

  const handleToggleFavorite = (e: React.MouseEvent, id: string, favorite: boolean) => {
    e.stopPropagation();
    updateConversation(id, { favorite: !favorite });
  };

  const handleTogglePin = (e: React.MouseEvent, id: string, pinned: boolean) => {
    e.stopPropagation();
    updateConversation(id, { pinned: !pinned });
  };

  const filteredConversations = conversations.filter((conv) => {
    const matchesSearch = conv.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter =
      filter === 'all' ||
      (filter === 'favorites' && conv.favorite) ||
      (filter === 'pinned' && conv.pinned);
    return matchesSearch && matchesFilter;
  });

  const lang: Language = settings.language;

  if (!sidebarOpen) return null;

  return (
    <div className="w-64 bg-gray-800 border-r border-gray-700 flex flex-col h-full overflow-hidden">
      {/* New Chat Button */}
      <div className="p-3 flex-shrink-0">
        <button
          onClick={handleNewChat}
          className="w-full flex items-center gap-2 px-3 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors text-white text-sm font-medium"
        >
          <Plus className="w-4 h-4" />
          {t('newChat', lang)}
        </button>
      </div>

      {/* Search */}
      <div className="px-3 pb-3 flex-shrink-0">
        <div className="relative">
          <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-400" />
          <input
            type="text"
            placeholder={t('search', lang)}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 bg-gray-700 border border-gray-600 rounded text-xs text-gray-200 placeholder-gray-400 focus:outline-none focus:border-blue-500"
          />
        </div>
      </div>

      {/* Conversations List */}
      <div className="flex-1 overflow-y-auto scrollbar-thin px-3 pb-3 space-y-1">
        {filteredConversations.length === 0 ? (
          <div className="text-center text-gray-500 text-xs py-4">
            {t('conversations', lang)}
          </div>
        ) : (
          filteredConversations.map((conv) => (
            <div
              key={conv.id}
              onClick={() => setCurrentConversation(conv)}
              className={`group relative p-2 rounded cursor-pointer transition-colors ${
                currentConversation?.id === conv.id
                  ? 'bg-gray-700 text-white'
                  : 'hover:bg-gray-750 text-gray-300'
              }`}
            >
              <div className="flex items-start gap-2">
                <MessageSquare className="w-3 h-3 mt-0.5 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium truncate">{conv.title}</p>
                  <p className="text-xs text-gray-500 mt-0.5">
                    {formatTimestamp(conv.updatedAt)}
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="absolute right-1 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 flex gap-1 bg-gray-800 rounded p-0.5">
                <button
                  onClick={(e) => handleToggleFavorite(e, conv.id, conv.favorite || false)}
                  className="p-1 hover:bg-gray-600 rounded"
                  title={conv.favorite ? 'Remove from favorites' : 'Add to favorites'}
                >
                  <Star
                    className={`w-3 h-3 ${conv.favorite ? 'text-yellow-500 fill-yellow-500' : 'text-gray-400'}`}
                  />
                </button>
                <button
                  onClick={(e) => handleDeleteConversation(e, conv.id)}
                  className="p-1 hover:bg-gray-600 rounded text-red-400"
                  title="Delete"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Settings Button */}
      <div className="p-3 border-t border-gray-700 flex-shrink-0">
        <button
          onClick={() => setSettingsOpen(true)}
          className="w-full flex items-center gap-2 px-3 py-2 hover:bg-gray-700 rounded transition-colors text-gray-300 text-xs"
        >
          <Settings className="w-3 h-3" />
          {t('settings', lang)}
        </button>
      </div>
    </div>
  );
}
