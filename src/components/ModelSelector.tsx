import React, { useState } from 'react';
import { ChevronDown, Search, Check, Image as ImageIcon, Video } from 'lucide-react';
import { useAppStore } from '../store/appStore';
import { t, Language } from '../services/i18n';

export function ModelSelector() {
  const { modelCards, selectedModel, setSelectedModel, settings } = useAppStore();
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const selectedModelCard = modelCards.find((m) => m.id === selectedModel);

  const filteredModels = modelCards.filter((model) => {
    const matchesSearch = 
      model.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      model.provider.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesSearch;
  });

  const lang: Language = settings.language;

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-1.5 bg-gray-700 hover:bg-gray-600 rounded transition-colors text-xs"
      >
        <span className="font-medium text-gray-200 truncate max-w-32">
          {selectedModelCard?.name || 'Select Model'}
        </span>
        {selectedModelCard?.isFree ? (
          <span className="px-1.5 py-0.5 bg-blue-600 text-white text-xs rounded-full">
            {t('free', lang)}
          </span>
        ) : selectedModelCard ? (
          <span className="px-1.5 py-0.5 bg-red-600 text-white text-xs rounded-full">
            {t('paid', lang)}
          </span>
        ) : null}
        <ChevronDown className={`w-3 h-3 text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-10"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute top-full left-0 mt-2 w-96 bg-gray-800 border border-gray-700 rounded-lg shadow-xl z-20 max-h-96 overflow-hidden">
            {/* Search */}
            <div className="p-2 border-b border-gray-700">
              <div className="relative">
                <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-400" />
                <input
                  type="text"
                  placeholder={t('searchModels', lang)}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-8 pr-3 py-1 bg-gray-700 border border-gray-600 rounded text-xs text-gray-200 placeholder-gray-400 focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            {/* Model List */}
            <div className="overflow-y-auto max-h-56 p-1 space-y-1">
              {filteredModels.length === 0 ? (
                <div className="text-center text-gray-500 text-xs py-3">
                  No models found
                </div>
              ) : (
                filteredModels.map((model) => (
                  <button
                    key={model.id}
                    onClick={() => {
                      setSelectedModel(model.id);
                      setIsOpen(false);
                    }}
                    className={`w-full p-2 rounded text-left transition-colors ${
                      selectedModel === model.id
                        ? 'bg-blue-600 text-white'
                        : 'hover:bg-gray-700 text-gray-200'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1 flex-wrap">
                          <span className="font-medium text-xs truncate">{model.name}</span>
                          {model.isFree ? (
                            <span className="px-1 py-0.5 bg-blue-600 text-white text-xs rounded flex-shrink-0">
                              {t('free', lang)}
                            </span>
                          ) : (
                            <span className="px-1 py-0.5 bg-red-600 text-white text-xs rounded flex-shrink-0">
                              {t('paid', lang)}
                            </span>
                          )}
                          {model.imageGeneration && (
                            <ImageIcon className="w-3 h-3 text-purple-400" />
                          )}
                          {model.videoGeneration && (
                            <Video className="w-3 h-3 text-pink-400" />
                          )}
                        </div>
                        <p className="text-xs text-gray-400 mt-0.5 truncate">{model.provider}</p>
                      </div>
                      {selectedModel === model.id && (
                        <Check className="w-3 h-3 flex-shrink-0" />
                      )}
                    </div>
                  </button>
                ))
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
