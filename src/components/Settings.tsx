import React, { useState, useEffect } from 'react';
import { X, Key, Palette, Globe, Type, Zap, Sliders, Save, Trash2 } from 'lucide-react';
import { useAppStore } from '../store/appStore';
import { useElectron } from '../hooks/useElectron';
import { t, Language } from '../services/i18n';
import { useOpenRouter } from '../hooks/useOpenRouter';

export function Settings() {
  const { settingsOpen, setSettingsOpen, settings, setSettings, updateSetting } = useAppStore();
  const { saveSetting } = useElectron();
  const { fetchModels } = useOpenRouter();

  const [localSettings, setLocalSettings] = useState(settings);
  const [showApiKey, setShowApiKey] = useState(false);

  useEffect(() => {
    setLocalSettings(settings);
  }, [settings]);

  const handleSave = async () => {
    setSettings(localSettings);
    
    // Save to Electron store
    await saveSetting('apiKey', localSettings.apiKey);
    await saveSetting('theme', localSettings.theme);
    await saveSetting('language', localSettings.language);

    // Refresh models if API key changed
    if (localSettings.apiKey !== settings.apiKey) {
      fetchModels();
    }

    setSettingsOpen(false);
  };

  const handleCancel = () => {
    setLocalSettings(settings);
    setSettingsOpen(false);
  };

  const handleClearData = () => {
    if (confirm('Are you sure you want to clear all conversations and settings?')) {
      localStorage.clear();
      window.location.reload();
    }
  };

  const lang: Language = localSettings.language;

  if (!settingsOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-gray-800 border border-gray-700 rounded-lg w-full max-w-md max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-700">
          <h2 className="text-sm font-semibold text-gray-200">{t('settings', lang)}</h2>
          <button
            onClick={handleCancel}
            className="p-1 hover:bg-gray-700 rounded transition-colors text-gray-400"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 space-y-4">
          {/* API Key */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-xs font-medium text-gray-300">
              <Key className="w-3 h-3" />
              {t('apiKey', lang)}
              {!localSettings.apiKey && (
                <span className="px-1.5 py-0.5 bg-red-600 text-white text-xs rounded">
                  Required
                </span>
              )}
            </label>
            <div className="flex gap-2">
              <input
                type={showApiKey ? 'text' : 'password'}
                value={localSettings.apiKey}
                onChange={(e) => setLocalSettings({ ...localSettings, apiKey: e.target.value })}
                placeholder="sk-or-..."
                className="flex-1 px-3 py-1.5 bg-gray-700 border border-gray-600 rounded text-xs text-gray-200 placeholder-gray-400 focus:outline-none focus:border-blue-500"
              />
              <button
                onClick={() => setShowApiKey(!showApiKey)}
                className="px-3 py-1.5 bg-gray-700 hover:bg-gray-600 rounded transition-colors text-gray-300 text-xs"
              >
                {showApiKey ? 'Hide' : 'Show'}
              </button>
            </div>
            <p className="text-xs text-gray-500">
              Get your API key from{' '}
              <a
                href="https://openrouter.ai/keys"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:underline"
              >
                OpenRouter
              </a>
            </p>
          </div>

          {/* Theme */}
          <div className="space-y-1">
            <label className="flex items-center gap-2 text-xs font-medium text-gray-300">
              <Palette className="w-3 h-3" />
              {t('theme', lang)}
            </label>
            <select
              value={localSettings.theme}
              onChange={(e) => setLocalSettings({ ...localSettings, theme: e.target.value as any })}
              className="w-full px-3 py-1.5 bg-gray-700 border border-gray-600 rounded text-xs text-gray-200 focus:outline-none focus:border-blue-500"
            >
              <option value="light">{t('light', lang)}</option>
              <option value="dark">{t('dark', lang)}</option>
              <option value="system">{t('system', lang)}</option>
            </select>
          </div>

          {/* Language */}
          <div className="space-y-1">
            <label className="flex items-center gap-2 text-xs font-medium text-gray-300">
              <Globe className="w-3 h-3" />
              {t('language', lang)}
            </label>
            <select
              value={localSettings.language}
              onChange={(e) => setLocalSettings({ ...localSettings, language: e.target.value as any })}
              className="w-full px-3 py-1.5 bg-gray-700 border border-gray-600 rounded text-xs text-gray-200 focus:outline-none focus:border-blue-500"
            >
              <option value="en">English</option>
              <option value="ne">नेपाली (Nepali)</option>
            </select>
          </div>

          {/* Temperature */}
          <div className="space-y-1">
            <label className="flex items-center gap-2 text-xs font-medium text-gray-300">
              <Zap className="w-3 h-3" />
              {t('temperature', lang)}: {localSettings.temperature.toFixed(1)}
            </label>
            <input
              type="range"
              min="0"
              max="2"
              step="0.1"
              value={localSettings.temperature}
              onChange={(e) => setLocalSettings({ ...localSettings, temperature: parseFloat(e.target.value) })}
              className="w-full"
            />
          </div>

          {/* Toggles */}
          <div className="space-y-2">
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-xs text-gray-300">{t('streaming', lang)}</span>
              <input
                type="checkbox"
                checked={localSettings.streaming}
                onChange={(e) => setLocalSettings({ ...localSettings, streaming: e.target.checked })}
                className="w-4 h-4 rounded bg-gray-700 border-gray-600 text-blue-600 focus:ring-blue-500"
              />
            </label>

            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-xs text-gray-300">{t('autoScroll', lang)}</span>
              <input
                type="checkbox"
                checked={localSettings.autoScroll}
                onChange={(e) => setLocalSettings({ ...localSettings, autoScroll: e.target.checked })}
                className="w-4 h-4 rounded bg-gray-700 border-gray-600 text-blue-600 focus:ring-blue-500"
              />
            </label>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-2 p-4 border-t border-gray-700">
          <button
            onClick={handleCancel}
            className="px-4 py-1.5 bg-gray-700 hover:bg-gray-600 rounded transition-colors text-gray-300 text-xs"
          >
            {t('cancel', lang)}
          </button>
          <button
            onClick={handleSave}
            className="flex items-center gap-1 px-4 py-1.5 bg-blue-600 hover:bg-blue-700 rounded transition-colors text-white text-xs"
          >
            <Save className="w-3 h-3" />
            {t('save', lang)}
          </button>
        </div>
      </div>
    </div>
  );
}
