# Career Guidance Chatbot

A chat app that acts as a career guidance counselor. It helps students choose careers, suggest skills and courses, and prepare for resumes and interviews.

## Features
- **System prompt:** the chatbot has the role of a career guidance counselor.
- **Conversation memory:** previous chats are loaded from MongoDB and sent with each new prompt, so the AI remembers the conversation.
- **Model selector:** a dropdown to choose the Gemini model (Gemini 3.5 Flash Lite or Gemini 3.5 Flash) used for the response.

## Tech Stack
- Node.js and Express
- EJS (views)
- MongoDB Atlas and Mongoose
- Vercel AI SDK with Google Gemini

## Environment Variables
- `MONGO_URI`
- `GOOGLE_GENERATIVE_AI_API_KEY`

## Run Locally
1. Clone the repository:
   ```
   git clone https://github.com/BENAZIR16CS/chat-app.git
   cd chat-app
   ```
2. Install packages:
   ```
   npm install
   ```
3. Create a `.env` file (see `.env.example`) and add the variables above.
4. Start the app:
   ```
   node index.js
   ```
5. Open http://localhost:3000

## Live Link
(https://chat-app-nine-delta-89.vercel.app/)
