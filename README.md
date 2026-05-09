# Open AI Hub Desktop

A modern AI desktop application similar to ChatGPT, built with Electron, React, TypeScript, and Tailwind CSS. Features OpenRouter API integration with support for multiple AI models, streaming responses, and a beautiful glassmorphism UI.

## Features

### Core Functionality
- **Multiple AI Model Selection** - Choose from various free AI models via OpenRouter
- **Streaming Responses** - Real-time streaming of AI responses
- **Markdown Rendering** - Rich text formatting with code syntax highlighting
- **Chat History** - Persistent conversation management with sidebar
- **Model Information Cards** - Detailed model information and capabilities
- **Search Models** - Filter and search available models

### User Interface
- **Modern Glassmorphism Design** - Beautiful, modern UI with blur effects
- **Light/Dark Mode** - Theme switching support
- **Custom Title Bar** - Custom window controls
- **Animated Transitions** - Smooth animations and transitions
- **Responsive Layout** - Adapts to different screen sizes
- **Sidebar Conversation System** - Easy conversation management

### Advanced Features
- **File Upload Support** - Upload files with your messages
- **Image Upload Support** - Share images in conversations
- **Keyboard Shortcuts** - Efficient keyboard navigation
- **Multi-language Support** - English and Nepali language options
- **Local Caching** - Fast local data persistence
- **Settings Page** - Comprehensive application settings
- **Export Chats** - Export conversations to Markdown/Text

### AI Features
- **OpenRouter API Integration** - Access to multiple AI providers
- **Free Models** - Automatically fetches and filters free models
- **Model Recommendation** - Smart model suggestions based on use case
- **Temperature Control** - Adjust response creativity
- **Token Management** - Control max tokens for responses
- **System Prompt Support** - Custom system prompts

## Tech Stack

### Frontend
- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Zustand** - State management
- **React Markdown** - Markdown rendering
- **Rehype Highlight** - Code syntax highlighting
- **Lucide React** - Icons

### Desktop
- **Electron** - Desktop framework
- **Electron Builder** - Application packaging
- **Electron Store** - Persistent storage

### Backend/API
- **OpenRouter API** - AI model provider
- **Axios** - HTTP client

## Installation

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd "AI EXE"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   Create a `.env` file in the root directory:
   ```env
   OPENROUTER_API_KEY=your_api_key_here
   OPENROUTER_BASE_URL=https://openrouter.ai/api/v1
   ```

   Get your API key from [OpenRouter](https://openrouter.ai/keys)

## Running the Application

### Development Mode

**Web only (Vite dev server):**
```bash
npm run dev
```

**Electron with hot reload:**
```bash
npm run electron:dev
```

### Building for Production

**Build web assets:**
```bash
npm run build
```

**Build Windows executable:**
```bash
npm run dist
```

The built application will be in the `dist/win-unpacked` directory.

## Usage

### First Time Setup

1. Launch the application
2. Open Settings (Ctrl+, or click Settings in sidebar)
3. Enter your OpenRouter API key
4. Click Save

### Basic Usage

1. **Start a Chat** - Click "New Chat" button or press Ctrl+N
2. **Select Model** - Use the model selector in the header
3. **Send Message** - Type your message and press Enter or click Send
4. **Stream Response** - Watch the AI response stream in real-time
5. **Continue Chat** - Keep the conversation going

### Managing Conversations

- **New Chat** - Start a fresh conversation
- **Delete Chat** - Remove unwanted conversations
- **Pin Chat** - Pin important conversations
- **Favorite Chat** - Mark conversations as favorites
- **Search Chats** - Find conversations by title

### Keyboard Shortcuts

- `Ctrl/Cmd + N` - New chat
- `Ctrl/Cmd + ,` - Open settings
- `Ctrl/Cmd + B` - Toggle sidebar
- `Ctrl/Cmd + Enter` - Send message
- `Escape` - Close modals

### Settings

- **API Key** - Your OpenRouter API key
- **Theme** - Light, Dark, or System
- **Language** - English or Nepali
- **Font Size** - Small, Medium, or Large
- **Streaming** - Enable/disable response streaming
- **Temperature** - Control response creativity (0-2)
- **Max Tokens** - Maximum response length
- **Auto Scroll** - Auto-scroll during streaming

## Project Structure

```
AI EXE/
├── electron/
│   ├── main.js          # Electron main process
│   └── preload.js       # Preload script for IPC
├── src/
│   ├── components/      # React components
│   │   ├── TitleBar.tsx
│   │   ├── Sidebar.tsx
│   │   ├── ChatArea.tsx
│   │   ├── ModelSelector.tsx
│   │   └── Settings.tsx
│   ├── hooks/          # Custom React hooks
│   │   ├── useKeyboardShortcuts.ts
│   │   ├── useElectron.ts
│   │   └── useOpenRouter.ts
│   ├── services/       # API and business logic
│   │   ├── openrouter.ts
│   │   └── i18n.ts
│   ├── store/          # State management
│   │   └── appStore.ts
│   ├── utils/          # Utility functions
│   │   └── helpers.ts
│   ├── types/          # TypeScript types
│   │   └── index.ts
│   ├── styles/         # Global styles
│   │   └── index.css
│   ├── App.tsx         # Main app component
│   └── main.tsx        # Entry point
├── dist/               # Build output
├── package.json        # Dependencies and scripts
├── vite.config.ts      # Vite configuration
├── tailwind.config.js  # Tailwind CSS configuration
├── tsconfig.json       # TypeScript configuration
└── .env                # Environment variables
```

## Supported Models

The application automatically fetches free models from OpenRouter. Popular free models include:

- **DeepSeek** - Excellent for coding and reasoning
- **Qwen** - Strong multilingual support
- **Mistral** - Fast and lightweight
- **Gemma** - Strong general assistant
- **Llama** - Balanced responses
- **Phi** - Small and fast
- **OpenChat** - Casual chat optimized

## Security

- API keys are stored securely using Electron Store
- No API keys are hardcoded in the application
- IPC communication uses contextBridge for security
- Node integration is disabled in renderer process
- Sandbox mode is enabled for security

## Troubleshooting

### Build Issues

**Issue:** Permission errors during Windows build
- **Solution:** The application builds successfully to `dist/win-unpacked` directory even if code signing fails. The executable works without code signing for development.

**Issue:** Port already in use
- **Solution:** Kill the process using port 5173 or use a different port with `npm run dev -- --port 5174`

### Runtime Issues

**Issue:** Models not loading
- **Solution:** Check your API key in settings and ensure you have internet connection

**Issue:** Streaming not working
- **Solution:** Check if streaming is enabled in settings

**Issue:** Dark mode not applying
- **Solution:** Ensure theme is set to "dark" in settings

## Development

### Adding New Features

1. Create components in `src/components/`
2. Add hooks in `src/hooks/`
3. Update state in `src/store/appStore.ts`
4. Add types in `src/types/index.ts`

### Code Style

- Use TypeScript for type safety
- Follow React best practices
- Use Tailwind CSS for styling
- Keep components small and focused
- Use custom hooks for reusable logic

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

ISC

## Acknowledgments

- OpenRouter for providing AI model access
- Electron team for the desktop framework
- React and TypeScript communities
- Tailwind CSS for the utility-first CSS framework

## Support

For issues and questions:
- Check the Troubleshooting section
- Open an issue on GitHub
- Contact the development team

## Roadmap

Future enhancements:
- Voice input/output
- Plugin system
- AI agents
- Workflow automation
- Multi-window support
- GPU acceleration
- More language support
- Custom model training integration
