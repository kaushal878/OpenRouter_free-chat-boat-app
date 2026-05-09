import React, { useRef, useEffect, useState } from 'react';
import { Send, Square, Upload, Image as ImageIcon, Paperclip, Copy, RefreshCw, MessageSquare, Video, Sparkles, Download } from 'lucide-react';
import { useAppStore } from '../store/appStore';
import { useOpenRouter } from '../hooks/useOpenRouter';
import { OpenRouterService } from '../services/openrouter';
import { generateId } from '../utils/helpers';
import { t, Language } from '../services/i18n';
import ReactMarkdown from 'react-markdown';
import rehypeHighlight from 'rehype-highlight';
import 'highlight.js/styles/github-dark.css';

export function ChatArea() {
  const {
    currentConversation,
    addMessage,
    updateLastMessage,
    updateConversation,
    isGenerating,
    setIsGenerating,
    settings,
    sidebarOpen,
  } = useAppStore();

  const { sendMessage, generateImage, generateVideo, selectedModel, tokenUsage, models } = useOpenRouter();
  const [input, setInput] = useState('');
  const [files, setFiles] = useState<File[]>([]);
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);
  const [isGeneratingVideo, setIsGeneratingVideo] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const lang: Language = settings.language;

  useEffect(() => {
    scrollToBottom();
  }, [currentConversation?.messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSend = async () => {
    if (!input.trim() && files.length === 0) return;
    if (!currentConversation) return;

    const userMessage: any = {
      id: generateId(),
      role: 'user',
      content: input,
      timestamp: Date.now(),
      files: files.map((file) => ({
        id: generateId(),
        name: file.name,
        type: file.type,
        size: file.size,
      })),
    };

    addMessage(currentConversation.id, userMessage);
    setInput('');
    setFiles([]);

    // Update conversation title if it's the first message
    if (currentConversation.messages.length === 0) {
      const title = input.substring(0, 50) + (input.length > 50 ? '...' : '');
      updateConversation(currentConversation.id, { title });
    }

    // Add assistant message placeholder
    const assistantMessage: any = {
      id: generateId(),
      role: 'assistant',
      content: '',
      timestamp: Date.now(),
    };

    addMessage(currentConversation.id, assistantMessage);
    setIsGenerating(true);
    setIsTyping(true);

    try {
      const messages = [
        ...currentConversation.messages,
        userMessage,
      ];

      let accumulatedContent = '';
      await sendMessage(messages, (chunk) => {
        accumulatedContent += chunk;
        updateLastMessage(currentConversation.id, accumulatedContent);
      });

      setIsGenerating(false);
      setIsTyping(false);
      
      // Check if response is empty or too short
      if (!assistantMessage.content || assistantMessage.content.trim().length < 10) {
        console.warn('Model returned empty or very short response');
        const alternatives = OpenRouterService.suggestAlternativeModels(selectedModel, models);
        const alternativeNames = alternatives.map(m => m.name).join(', ');
        const suggestionMessage = `\n\n⚠️ This model returned an empty or very short response. Please try a different model.\n\nRecommended alternatives: ${alternativeNames}`;
        updateLastMessage(currentConversation.id, assistantMessage.content + suggestionMessage);
      }
    } catch (error: any) {
      console.error('Error sending message:', error);
      let errorMessage = '\n\nSorry, there was an error processing your request.';
      
      if (error.message) {
        errorMessage = `\n\nError: ${error.message}`;
        
        // If it's a timeout or model failure, suggest alternatives
        if (error.message.includes('did not respond') || error.message.includes('timeout') || error.message.includes('experiencing issues')) {
          const alternatives = OpenRouterService.suggestAlternativeModels(selectedModel, models);
          const alternativeNames = alternatives.map(m => m.name).join(', ');
          errorMessage += `\n\nRecommended alternatives: ${alternativeNames}`;
        }
      }
      
      updateLastMessage(
        currentConversation.id,
        assistantMessage.content + errorMessage
      );
      setIsGenerating(false);
      setIsTyping(false);
    }
  };

  const handleGenerateImage = async () => {
    if (!input.trim() || !currentConversation) return;

    const userMessage: any = {
      id: generateId(),
      role: 'user',
      content: `[Generate Image: ${input}]`,
      timestamp: Date.now(),
    };

    addMessage(currentConversation.id, userMessage);
    const originalInput = input;
    setInput('');
    setIsGeneratingImage(true);

    try {
      const image = await generateImage(originalInput, selectedModel);
      
      const assistantMessage: any = {
        id: generateId(),
        role: 'assistant',
        content: `Here's your generated image based on: "${originalInput}"`,
        timestamp: Date.now(),
        images: [image],
      };

      addMessage(currentConversation.id, assistantMessage);
    } catch (error: any) {
      console.error('Error generating image:', error);
      const errorMessage: any = {
        id: generateId(),
        role: 'assistant',
        content: `Sorry, I couldn't generate the image. ${error.message || 'Please try again.'}`,
        timestamp: Date.now(),
      };
      addMessage(currentConversation.id, errorMessage);
    } finally {
      setIsGeneratingImage(false);
    }
  };

  const handleGenerateVideo = async () => {
    if (!input.trim() || !currentConversation) return;

    const userMessage: any = {
      id: generateId(),
      role: 'user',
      content: `[Generate Video: ${input}]`,
      timestamp: Date.now(),
    };

    addMessage(currentConversation.id, userMessage);
    const originalInput = input;
    setInput('');
    setIsGeneratingVideo(true);

    try {
      const video = await generateVideo(originalInput, selectedModel);
      
      const assistantMessage: any = {
        id: generateId(),
        role: 'assistant',
        content: `Here's your generated video based on: "${originalInput}"`,
        timestamp: Date.now(),
        videos: [video],
      };

      addMessage(currentConversation.id, assistantMessage);
    } catch (error: any) {
      console.error('Error generating video:', error);
      const errorMessage: any = {
        id: generateId(),
        role: 'assistant',
        content: `Sorry, I couldn't generate the video. ${error.message || 'Video generation is coming soon.'}`,
        timestamp: Date.now(),
      };
      addMessage(currentConversation.id, errorMessage);
    } finally {
      setIsGeneratingVideo(false);
    }
  };

  const handleStopGeneration = () => {
    setIsGenerating(false);
  };

  const handleRegenerate = async () => {
    if (!currentConversation || currentConversation.messages.length < 2) return;

    // Remove the last assistant message
    const messages = currentConversation.messages.slice(0, -1);
    updateConversation(currentConversation.id, { messages });

    // Re-send the last user message
    const lastUserMessage = messages[messages.length - 1];
    if (lastUserMessage.role === 'assistant') {
      // Find the last user message
      const lastUserMsgIndex = messages.findLastIndex((msg) => msg.role === 'user');
      if (lastUserMsgIndex !== -1) {
        const userMessages = messages.slice(0, lastUserMsgIndex + 1);
        handleSendWithMessages(userMessages);
      }
    }
  };

  const handleDownloadImage = (imageUrl: string, prompt: string) => {
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = `ai-image-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDownloadVideo = (videoUrl: string, prompt: string) => {
    const link = document.createElement('a');
    link.href = videoUrl;
    link.download = `ai-video-${Date.now()}.mp4`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDownloadText = (content: string, filename: string = 'response.txt') => {
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleSendWithMessages = async (messages: any[]) => {
    if (!currentConversation) return;

    const assistantMessage: any = {
      id: generateId(),
      role: 'assistant',
      content: '',
      timestamp: Date.now(),
    };

    addMessage(currentConversation.id, assistantMessage);
    setIsGenerating(true);

    try {
      await sendMessage([...messages, assistantMessage], (chunk) => {
        updateLastMessage(currentConversation.id, assistantMessage.content + chunk);
      });

      setIsGenerating(false);
    } catch (error) {
      console.error('Error sending message:', error);
      setIsGenerating(false);
    }
  };

  const handleCopy = (content: string) => {
    navigator.clipboard.writeText(content);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleFileUpload = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.multiple = true;
    input.onchange = (e) => {
      const target = e.target as HTMLInputElement;
      if (target.files) {
        setFiles([...files, ...Array.from(target.files)]);
      }
    };
    input.click();
  };

  const handleImageUpload = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.multiple = true;
    input.onchange = (e) => {
      const target = e.target as HTMLInputElement;
      if (target.files) {
        setFiles([...files, ...Array.from(target.files)]);
      }
    };
    input.click();
  };

  const removeFile = (index: number) => {
    setFiles(files.filter((_, i) => i !== index));
  };

  if (!currentConversation) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center text-gray-500">
          <MessageSquare className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p className="text-base">{t('welcome', lang)}</p>
          <p className="text-sm mt-1">{t('welcomeDesc', lang)}</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex flex-col h-full overflow-hidden ${sidebarOpen ? 'ml-64' : ''}`}>
      {/* Messages */}
      <div className="flex-1 overflow-y-auto scrollbar-thin p-4 space-y-4">
        {currentConversation.messages.map((message, index) => {
          const isLastMessage = index === currentConversation.messages.length - 1;
          const isLastAssistantMessage = isLastMessage && message.role === 'assistant';
          const isGeneratingThisMessage = isGenerating && isLastAssistantMessage;

          return (
            <div
              key={message.id}
              className={`flex gap-3 ${
                message.role === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              <div
                className={`max-w-2xl ${
                  message.role === 'user'
                    ? 'bg-blue-600 text-white rounded-xl rounded-br-md'
                    : 'bg-gray-700 text-gray-100 rounded-xl rounded-bl-md'
                } p-3 text-sm relative`}
              >
                {message.files && message.files.length > 0 && (
                  <div className="mb-2 flex flex-wrap gap-1">
                    {message.files.map((file: any) => (
                      <div
                        key={file.id}
                        className="text-xs bg-black/20 px-2 py-0.5 rounded"
                      >
                        {file.name}
                      </div>
                    ))}
                  </div>
                )}

                {message.images && message.images.length > 0 && (
                  <div className="mb-2 space-y-2">
                    {message.images.map((image: any) => (
                      <div key={image.id} className="relative group">
                        <img
                          src={image.url}
                          alt={image.prompt}
                          className="rounded-lg max-w-full h-auto"
                          loading="lazy"
                        />
                        <p className="text-xs text-gray-400 mt-1 italic">{image.prompt}</p>
                        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 flex gap-1 bg-black/50 rounded-lg p-1">
                          <button
                            onClick={() => handleDownloadImage(image.url, image.prompt)}
                            className="p-1 bg-white/20 hover:bg-white/30 rounded text-white"
                            title="Download image"
                          >
                            <Download className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {message.videos && message.videos.length > 0 && (
                  <div className="mb-2 space-y-2">
                    {message.videos.map((video: any) => (
                      <div key={video.id} className="relative group">
                        <video
                          src={video.url}
                          controls
                          className="rounded-lg max-w-full h-auto"
                        />
                        <p className="text-xs text-gray-400 mt-1 italic">{video.prompt}</p>
                        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 flex gap-1 bg-black/50 rounded-lg p-1">
                          <button
                            onClick={() => handleDownloadVideo(video.url, video.prompt)}
                            className="p-1 bg-white/20 hover:bg-white/30 rounded text-white"
                            title="Download video"
                          >
                            <Download className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                
                {/* Typing Indicator */}
                {isGeneratingThisMessage && !message.content && (
                  <div className="flex items-center gap-2 text-gray-400">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                    <span className="text-xs">AI is thinking...</span>
                  </div>
                )}
                
                {/* Stop Button during generation */}
                {isGeneratingThisMessage && message.content && (
                  <button
                    onClick={handleStopGeneration}
                    className="absolute top-2 right-2 p-1.5 bg-red-600 hover:bg-red-700 rounded-lg text-white flex items-center gap-1 text-xs"
                    title="Stop generation"
                  >
                    <Square className="w-3 h-3" />
                    Stop
                  </button>
                )}
              
                {message.role === 'assistant' ? (
                  <div className="prose prose-invert prose-sm max-w-none">
                    <ReactMarkdown
                      rehypePlugins={[rehypeHighlight]}
                      components={{
                        code: ({ node, inline, className, children, ...props }: any) => {
                          const match = /language-(\w+)/.exec(className || '');
                          return !inline && match ? (
                            <code className={className} {...props}>
                              {children}
                            </code>
                          ) : (
                            <code className="bg-gray-600 px-1 py-0.5 rounded text-xs" {...props}>
                              {children}
                            </code>
                          );
                        },
                      }}
                    >
                      {message.content}
                    </ReactMarkdown>
                  </div>
                ) : (
                  <p className="whitespace-pre-wrap">{message.content}</p>
                )}

                {/* Action Buttons */}
                {message.role === 'assistant' && message.content && !isGeneratingThisMessage && (
                  <>
                    <div className="flex gap-2 mt-2 pt-2 border-t border-gray-600 flex-wrap">
                    <button
                      onClick={() => handleCopy(message.content)}
                      className="text-xs text-gray-400 hover:text-white flex items-center gap-1 px-2 py-1 hover:bg-gray-600 rounded"
                    >
                      <Copy className="w-3 h-3" />
                      Copy
                    </button>
                    <button
                      onClick={() => handleDownloadText(message.content)}
                      className="text-xs text-gray-400 hover:text-white flex items-center gap-1 px-2 py-1 hover:bg-gray-600 rounded"
                    >
                      <Download className="w-3 h-3" />
                      Download
                    </button>
                    <button
                      onClick={handleRegenerate}
                      className="text-xs text-gray-400 hover:text-white flex items-center gap-1 px-2 py-1 hover:bg-gray-600 rounded"
                    >
                      <RefreshCw className="w-3 h-3" />
                      Regenerate
                    </button>
                  </div>
                  
                    {/* Token Usage for this message */}
                    {index === currentConversation.messages.length - 1 && tokenUsage && (
                      <div className="text-xs text-gray-500 mt-1">
                        Tokens: {tokenUsage.totalTokens} (Prompt: {tokenUsage.promptTokens}, Completion: {tokenUsage.completionTokens})
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          );
        })}
        
        {/* Typing indicator for new message */}
        {isGenerating && !isTyping && (
          <div className="flex gap-3 justify-start">
            <div className="bg-gray-700 text-gray-100 rounded-xl rounded-bl-md p-3 text-sm">
              <div className="flex items-center gap-2 text-gray-400">
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
                <span className="text-xs">AI is thinking...</span>
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-3 border-t border-gray-700">
        {files.length > 0 && (
          <div className="mb-2 flex flex-wrap gap-1">
            {files.map((file, index) => (
              <div
                key={index}
                className="bg-gray-700 px-2 py-1 rounded-lg text-xs flex items-center gap-1"
              >
                <Paperclip className="w-3 h-3" />
                <span className="truncate max-w-24">{file.name}</span>
                <button
                  onClick={() => removeFile(index)}
                  className="text-gray-400 hover:text-white text-xs"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}

        <div className="flex gap-2 items-end">
          <div className="flex gap-1">
            <button
              onClick={handleFileUpload}
              className="p-2 hover:bg-gray-700 rounded-lg transition-colors text-gray-400"
              title={t('uploadFile', lang)}
            >
              <Paperclip className="w-4 h-4" />
            </button>
            <button
              onClick={handleImageUpload}
              className="p-2 hover:bg-gray-700 rounded-lg transition-colors text-gray-400"
              title={t('uploadImage', lang)}
            >
              <ImageIcon className="w-4 h-4" />
            </button>
          </div>

          <textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder={t('typeMessage', lang) + " (Use Image/Video buttons for generation)"}
            className="flex-1 bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-sm text-gray-200 placeholder-gray-400 focus:outline-none focus:border-blue-500 resize-none"
            rows={1}
            style={{ minHeight: '40px', maxHeight: '120px' }}
          />

          <div className="flex gap-1">
            <button
              onClick={handleGenerateImage}
              disabled={!input.trim() || isGeneratingImage || isGenerating}
              className="p-2 bg-purple-600 hover:bg-purple-700 disabled:bg-gray-600 disabled:cursor-not-allowed rounded-lg transition-colors text-white flex items-center gap-1"
              title="Generate Image from description"
            >
              {isGeneratingImage ? (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <ImageIcon className="w-4 h-4" />
                  <span className="text-xs hidden sm:inline">Image</span>
                </>
              )}
            </button>
            <button
              onClick={handleGenerateVideo}
              disabled={!input.trim() || isGeneratingVideo || isGenerating}
              className="p-2 bg-pink-600 hover:bg-pink-700 disabled:bg-gray-600 disabled:cursor-not-allowed rounded-lg transition-colors text-white flex items-center gap-1"
              title="Generate Video from description"
            >
              {isGeneratingVideo ? (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <Video className="w-4 h-4" />
                  <span className="text-xs hidden sm:inline">Video</span>
                </>
              )}
            </button>
            
            {isGenerating ? (
              <button
                onClick={handleStopGeneration}
                className="p-2 bg-red-600 hover:bg-red-700 rounded-lg transition-colors text-white animate-pulse"
                title={t('stopGeneration', lang)}
              >
                <Square className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={handleSend}
                disabled={!input.trim() && files.length === 0}
                className="p-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed rounded-lg transition-colors text-white"
                title={t('sendMessage', lang)}
              >
                <Send className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
