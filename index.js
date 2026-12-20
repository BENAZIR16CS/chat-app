import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import { generateText } from "ai";
import { google } from "@ai-sdk/google";

// const result = await generateText({
//   model: google("gemini-3.5-flash-lite"),
//   prompt: "How to remove npm pkg? list only cmds.",
// });

// // console.log(result);
// console.log(result.text)
// console.log(result.content);
// console.log(result.toolCalls);

const app = express();

// configs
app.set("view engine", "ejs");
app.use(express.static("public"));
app.use(express.urlencoded({
    extended: true
}));

// chatSchema
const chatSchema = new mongoose.Schema({
    user_prompt: {
        type: String, 
        required: true,
        trim: true
    },
    ai_response: {
        type: String,
        trim: true
    }
}, {timestamps: true});

const Chat = mongoose.model("chat", chatSchema);

// const chats = [
//   {
//     user_prompt: "lorem ipsum dollar amit...",
//     ai_response:
//       "lorem ipsum dollar amit... lorem ipsum dollar amit... lorem ipsum dollar amit... lorem ipsum dollar amit... lorem ipsum dollar amit...",
//   }
// ];



// api endpoints
app.get("/", async (req, res)=>{
    const chats = await Chat.find();
    res.render("home", {chats});
});

app.post("/new", async (req, res) => {
  console.log(req.body);
  const prompt = req.body.prompt.trim();

  const allowedModels = ["gemini-3.5-flash-lite", "gemini-3.5-flash"];
  const selectedModel = allowedModels.includes(req.body.model) ? req.body.model : allowedModels[0];

 const recentChats = await Chat.find().sort({ createdAt: -1 }).limit(10);
 const previousChats = recentChats.reverse();
 const messages = [];
 previousChats.forEach((chat) => {
  messages.push({ role: "user", content: chat.user_prompt });
  if (chat.ai_response) {
    messages.push({ role: "assistant", content: chat.ai_response });
  }
 });
messages.push({ role: "user", content: prompt });

  const {text} = await generateText({
    model: google(selectedModel),
    system: "You are a friendly and professional career guidance counselor. Help students choose careers, suggest skills and courses, explain job markets, and give resume and interview advice. Ask about their interests and strengths when needed. Keep answers clear and practical.",
    messages: messages,
  });

  await Chat.insertOne({user_prompt: prompt, ai_response: text});

  res.redirect("/");
})

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("connected to the database."))
  .catch((e) => console.error(`Error while connection to the database.\nError: ${e}`));

// run the server locally only (Vercel handles this itself)
if (!process.env.VERCEL) {
  app.listen(3000, () => console.log("Server is running at: http://localhost:3000"));
}

export default app;