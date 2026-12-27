# AETHER AI — Modern AI Chatbot Web App

A sleek, responsive, ChatGPT-inspired AI chatbot web application built with **React**, **Vite**, and **Tailwind CSS**. Runs 100% locally with a simulated contextual AI engine and persistent `localStorage` chat history — no API keys required.

## Features

- **Collapsible Sidebar**: Grouped chat history (Today, Yesterday, Previous 7 Days, Older), real-time search, inline rename, delete confirmation, and user profile section.
- **Responsive Mobile Navigation**: Smooth slide-over drawer for phones and tablets.
- **Welcoming Landing Screen**: Suggested prompt cards for instant conversations.
- **Rich Chat Experience**: Message bubbles, streaming/typing animation, thinking indicators, timestamps, markdown rendering with syntax-styled code blocks, copy buttons, and regenerate response.
- **Dark / Light Mode**: Smooth theme toggle persisted across sessions.
- **Keyboard Shortcuts**: `Enter` to send, `Shift + Enter` for newline, `Ctrl/Cmd + K` for new chat, `Ctrl/Cmd + B` to toggle sidebar.
- **Persistent History**: All conversations, active chat, theme, and profile are saved in `localStorage`.

## Run Locally

```bash
npm install
npm run dev
```

## Build for Production

```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages

1. Update the `"homepage"` field in `package.json` with your GitHub username and repo name:
   ```json
   "homepage": "https://<your-username>.github.io/<repo-name>/"
   ```
2. Run:
   ```bash
   npm run deploy
   ```
