import React from 'react';
import { Minus, Maximize2, X, MessageSquare } from 'lucide-react';
import { useElectron } from '../hooks/useElectron';

export function TitleBar() {
  const { minimizeWindow, maximizeWindow, closeWindow } = useElectron();

  return (
    <div className="h-8 bg-gray-800 border-b border-gray-700 flex items-center justify-between px-3 select-none">
      <div className="flex items-center gap-2">
        <MessageSquare className="w-4 h-4 text-blue-500" />
        <span className="text-xs font-semibold text-gray-200">Open AI Hub</span>
      </div>
      
      <div className="flex items-center gap-1">
        <button
          onClick={minimizeWindow}
          className="p-1 hover:bg-gray-700 rounded transition-colors"
          title="Minimize"
        >
          <Minus className="w-3 h-3 text-gray-400" />
        </button>
        
        <button
          onClick={maximizeWindow}
          className="p-1 hover:bg-gray-700 rounded transition-colors"
          title="Maximize"
        >
          <Maximize2 className="w-3 h-3 text-gray-400" />
        </button>
        
        <button
          onClick={closeWindow}
          className="p-1 hover:bg-red-600 rounded transition-colors"
          title="Close"
        >
          <X className="w-3 h-3 text-gray-400 hover:text-white" />
        </button>
      </div>
    </div>
  );
}
