import { useEffect, useState } from 'react';
import { useAppStore } from '../store/appStore';

export function useElectron() {
  const { settings, setSettings } = useAppStore();
  const [isElectron, setIsElectron] = useState(false);

  useEffect(() => {
    const checkElectron = () => {
      setIsElectron(typeof window.electronAPI !== 'undefined');
    };

    checkElectron();

    // Load settings from Electron store if available
    if (window.electronAPI) {
      loadSettings();
      setupEventListeners();
    }

    return () => {
      if (window.electronAPI) {
        cleanupEventListeners();
      }
    };
  }, []);

  const loadSettings = async () => {
    try {
      const apiKey = await window.electronAPI.getStoreValue('apiKey');
      const theme = await window.electronAPI.getStoreValue('theme');
      const language = await window.electronAPI.getStoreValue('language');

      if (apiKey || theme || language) {
        setSettings({
          ...settings,
          apiKey: apiKey || settings.apiKey,
          theme: theme || settings.theme,
          language: language || settings.language,
        });
      }
    } catch (error) {
      console.error('Error loading settings:', error);
    }
  };

  const saveSetting = async (key: string, value: any) => {
    if (!window.electronAPI) return;

    try {
      await window.electronAPI.setStoreValue(key, value);
    } catch (error) {
      console.error('Error saving setting:', error);
    }
  };

  const setupEventListeners = () => {
    if (!window.electronAPI) return;

    window.electronAPI.onNewChat(() => {
      // Handle new chat event
      console.log('New chat requested');
    });

    window.electronAPI.onOpenSettings(() => {
      // Handle open settings event
      console.log('Settings requested');
    });

    window.electronAPI.onOpenAbout(() => {
      // Handle open about event
      console.log('About requested');
    });
  };

  const cleanupEventListeners = () => {
    if (!window.electronAPI) return;

    window.electronAPI.removeListener('new-chat', () => {});
    window.electronAPI.removeListener('open-settings', () => {});
    window.electronAPI.removeListener('open-about', () => {});
  };

  const minimizeWindow = async () => {
    if (window.electronAPI) {
      await window.electronAPI.minimizeWindow();
    }
  };

  const maximizeWindow = async () => {
    if (window.electronAPI) {
      await window.electronAPI.maximizeWindow();
    }
  };

  const closeWindow = async () => {
    if (window.electronAPI) {
      await window.electronAPI.closeWindow();
    }
  };

  return {
    isElectron,
    saveSetting,
    minimizeWindow,
    maximizeWindow,
    closeWindow,
  };
}
