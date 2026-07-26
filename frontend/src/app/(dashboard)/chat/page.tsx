/**
 * CS CAMPUS — AI Chat Mentor Page
 * Wired to backend Gemini AI chat API with mock fallback
 */
"use client";

import { useState, useRef, useEffect } from "react";
import { Send, Bot, User, Sparkles } from "lucide-react";
import { apiSendChat } from "@/lib/api";
import { useAuthStore } from "@/store/useAuthStore";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

const initialMessages: Message[] = [
  { id: "1", role: "assistant", content: "Hi! I'm your AI Learning Mentor 🤖. I can help you with:\n\n• Personalized learning roadmaps\n• DSA problem explanations\n• Project ideas & guidance\n• Interview preparation tips\n\nWhat would you like to learn today?" },
];

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { isLoggedIn } = useAuthStore();

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim()) return;
    const userMsg: Message = { id: Date.now().toString(), role: "user", content: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    try {
      // Try backend API first (needs auth + Gemini key)
      if (isLoggedIn) {
        const response = await apiSendChat(input);
        const aiMsg: Message = {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: response.content,
        };
        setMessages((prev) => [...prev, aiMsg]);
      } else {
        throw new Error("Not logged in");
      }
    } catch {
      // Fallback response if backend is down or not logged in
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(), role: "assistant",
        content: "That's a great question! Let me help you with that.\n\nBased on your current progress, I'd recommend focusing on:\n\n1. **Arrays & Strings** — You're almost done with these!\n2. **Linked Lists** — Good foundation for trees\n3. **Binary Trees** — Essential for interviews\n\nWould you like me to create a detailed study plan for any of these topics?\n\n*💡 Tip: Connect the backend with a Gemini API key for real AI responses!*",
      };
      setTimeout(() => {
        setMessages((prev) => [...prev, aiMsg]);
      }, 1000);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fade-in max-w-3xl mx-auto flex flex-col h-[calc(100vh-120px)]">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-[0_0_20px_rgba(139,92,246,0.3)]">
          <Bot className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-4xl md:text-5xl font-bold text-white flex items-center gap-3 tracking-tight min-h-[100px]">AI Mentor <Sparkles className="w-4 h-4 text-purple-400" /></h1>
          <p className="text-[11px] text-emerald-400">Online • Ready to help</p>
        </div>
      </div>
      <div ref={scrollRef} className="flex-1 overflow-y-auto rounded-2xl bg-white/[0.02] border border-white/[0.06] p-4 space-y-4 mb-4">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex gap-3 ${msg.role === "user" ? "justify-end" : ""}`}>
            {msg.role === "assistant" && (
              <div className="w-8 h-8 rounded-lg bg-purple-500/20 border border-purple-500/30 flex items-center justify-center flex-shrink-0">
                <Bot className="w-4 h-4 text-purple-400" />
              </div>
            )}
            <div className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
              msg.role === "user" ? "bg-blue-500/15 text-blue-100 border border-blue-500/20 rounded-br-md" : "bg-white/[0.04] text-slate-300 border border-white/[0.06] rounded-bl-md"
            }`}>{msg.content}</div>
            {msg.role === "user" && (
              <div className="w-8 h-8 rounded-lg bg-blue-500/20 border border-blue-500/30 flex items-center justify-center flex-shrink-0">
                <User className="w-4 h-4 text-blue-400" />
              </div>
            )}
          </div>
        ))}
        {isTyping && (
          <div className="flex gap-2">
            <div className="w-8 h-8 rounded-lg bg-purple-500/20 border border-purple-500/30 flex items-center justify-center">
              <Bot className="w-4 h-4 text-purple-400" />
            </div>
            <div className="bg-white/[0.04] border border-white/[0.06] rounded-2xl rounded-bl-md px-4 py-3">
              <div className="flex gap-1">
                <div className="w-2 h-2 rounded-full bg-slate-500 animate-bounce" style={{ animationDelay: "0ms" }} />
                <div className="w-2 h-2 rounded-full bg-slate-500 animate-bounce" style={{ animationDelay: "150ms" }} />
                <div className="w-2 h-2 rounded-full bg-slate-500 animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
            </div>
          </div>
        )}
      </div>
      <div className="flex gap-3">
        <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          placeholder="Ask your AI mentor anything..."
          className="flex-1 px-5 py-4 rounded-xl bg-white/[0.04] border border-white/[0.06] text-base text-slate-300 placeholder:text-slate-600 focus:outline-none focus:border-blue-500/30 transition-all"
        />
        <button onClick={sendMessage}
          className="px-5 py-4 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm font-semibold hover:shadow-[0_0_20px_rgba(59,130,246,0.3)] transition-all active:scale-95"
        ><Send className="w-10 h-10" /></button>
      </div>
    </div>
  );
}