# Quick Start Guide

## Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set up your API key:
   - Copy `.env.example` to `.env`
   - Add your OpenRouter API key to `.env`

3. Run the application:
   ```bash
   npm run electron:dev
   ```

## Getting an API Key

1. Go to [https://openrouter.ai/keys](https://openrouter.ai/keys)
2. Sign up or log in
3. Create a new API key
4. Copy the key and add it to your `.env` file

## First Steps

1. Launch the application
2. Click Settings (or press Ctrl+,)
3. Enter your API key
4. Click Save
5. Start chatting!

## Common Commands

```bash
# Install dependencies
npm install

# Run development server (web only)
npm run dev

# Run with Electron
npm run electron:dev

# Build for production
npm run build

# Create Windows executable
npm run dist
```

## Tips

- Use Ctrl+N to start a new chat
- Use Ctrl+B to toggle the sidebar
- Use Ctrl+, to open settings
- Press Enter to send messages
- Press Shift+Enter for new lines

## Troubleshooting

**Models not loading?**
- Check your API key in settings
- Ensure you have internet connection

**Build failing?**
- Ensure all dependencies are installed
- Check Node.js version (v18+ required)

**App not starting?**
- Check that Electron is installed
- Verify the main.js file exists

## Support

For more help, see the main README.md file.
