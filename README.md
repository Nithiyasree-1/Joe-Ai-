# Joe Ai - AI Chatbot Application

A modern, production-ready full-stack AI chatbot application featuring a beautiful gradient UI and Google Gemini AI integration.

## Features
- **Frontend**: React, Vite, Tailwind CSS v4, Lucide React icons
- **Backend**: Node.js, Express, Google Gen AI SDK
- **Design**: Premium gradient UI with light and dark mode, matching ChatFlow theme
- **AI Engine**: Google Gemini 2.5 Flash
- **Memory**: Maintains conversation history for context-aware replies
- **Responsive**: Mobile-friendly, centered chat card with dynamic scroll

## Project Structure
```text
/
├── client/          # React + Vite Frontend
│   ├── src/
│   │   ├── App.jsx  # Main application UI and logic
│   │   ├── index.css # Tailwind & custom CSS themes
│   │   └── main.jsx # React DOM entry
│   ├── package.json
│   └── vite.config.js
└── server/          # Node.js + Express Backend
    ├── index.js     # API Route and Gemini Integration
    ├── .env.example # Environment variable template
    └── package.json
```

## Setup Instructions

### Prerequisites
- Node.js (v18+ recommended)
- A Google Gemini API Key. You can get one from [Google AI Studio](https://aistudio.google.com/app/apikey).

### 1. Backend Setup
1. Open a terminal and navigate to the `server` directory:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file from the example:
   ```bash
   cp .env.example .env
   ```
4. Open the `.env` file and replace `your_api_key_here` with your actual Gemini API Key:
   ```env
   GEMINI_API_KEY=AIzaSy...
   PORT=5000
   ```
5. Start the backend server:
   ```bash
   npm start
   ```

### 2. Frontend Setup
1. Open a new terminal and navigate to the `client` directory:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
4. Open your browser to the local URL provided by Vite (usually `http://localhost:5173`).

## Usage
- Enter a query in the beautifully designed message box and press Enter or the send icon.
- You can toggle Dark/Light mode using the icon at the top right of the screen.
- Enjoy an intelligent, context-aware chatbot!
