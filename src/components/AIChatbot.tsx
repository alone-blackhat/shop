import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send } from "lucide-react";
import { ChatMessage } from "../types";

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "model",
      text: "Welcome to GlowCare. I am your personal wellness & beauty advisor. How may I assist you with our organic face wash, essential hair oils, creams, or track your shipment today?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messageEndRef = useRef<HTMLDivElement>(null);

  const SUGGESTED_PROMPTS = [
    "Skincare recommendations",
    "Show active promo codes",
    "About Priya Sharma (Founder)",
    "Track order #GLOW-8921"
  ];

  useEffect(() => {
    if (messageEndRef.current) {
      messageEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;
    setIsLoading(true);

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");

    try {
      const chatHistory = [...messages, userMsg].map(({ role, text }) => ({
        role,
        text,
      }));

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ messages: chatHistory }),
      });

      const data = await response.json();

      const assistantMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        role: "model",
        text: data.text || "I apologize, our beauty sync system is currently digesting. Please consult again.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      console.error("AI chat error:", err);
      const errorMsg: ChatMessage = {
        id: `err-${Date.now()}`,
        role: "model",
        text: "My apologies. Our local server experienced a transient timeout. Try entering the promocode GLOWCARE30 for 30% off!",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Chat Trigger button */}
      <button
        id="btn-bot-trigger"
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 z-[999] flex items-center gap-2 px-5 py-4 bg-gradient-to-r from-stone-905 from-stone-900 to-[#aa841e] text-white rounded-full shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300 ${
          isOpen ? "opacity-0 scale-90 pointer-events-none" : "opacity-100 scale-100"
        }`}
      >
        <MessageSquare className="w-5 h-5 text-amber-300 animate-pulse" />
        <span className="font-sans font-semibold tracking-wide text-xs uppercase text-amber-50">Consult Advisor</span>
      </button>

      {/* Slide-out Assistant Console */}
      <div
        id="pnl-bot-console"
        className={`fixed bottom-6 right-6 z-[1000] w-[92vw] sm:w-[410px] h-[580px] max-h-[85vh] bg-white border border-stone-200 rounded-3xl shadow-2xl flex flex-col overflow-hidden transition-all duration-500 text-stone-800 ${
          isOpen ? "translate-y-0 opacity-100 scale-100 pointer-events-auto" : "translate-y-12 opacity-0 scale-95 pointer-events-none"
        }`}
      >
        {/* Chat Header */}
        <div className="p-4 bg-stone-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="relative">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-400/30 flex items-center justify-center text-amber-400">
                <MessageSquare className="w-5 h-5 text-amber-300" />
              </div>
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-stone-900" />
            </div>
            <div>
              <h4 className="font-display font-bold text-white text-sm tracking-wide">GlowCare Advisor</h4>
              <p className="font-mono text-[9px] text-amber-400 uppercase tracking-widest font-bold">Online • Skin Expert AP</p>
            </div>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="p-1.5 hover:bg-stone-800 rounded-lg transition-colors cursor-pointer text-stone-300 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Messages Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 font-sans text-sm bg-[#faf8f5]">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col max-w-[85%] ${
                msg.role === "user" ? "ml-auto items-end" : "mr-auto items-start"
              }`}
            >
              {/* Message Bubble */}
              <div
                className={`p-3.5 rounded-2xl leading-relaxed text-sm ${
                  msg.role === "user"
                    ? "bg-stone-900 text-white rounded-tr-none shadow-md"
                    : "bg-white border border-stone-200 text-stone-700 rounded-tl-none shadow-sm"
                }`}
              >
                <div className="whitespace-pre-wrap select-text">
                  {msg.text}
                </div>
              </div>
              {/* Time stamps */}
              <span className="text-[9px] text-stone-400 font-mono mt-1 px-1 font-semibold">{msg.timestamp}</span>
            </div>
          ))}

          {/* Loader bubble */}
          {isLoading && (
            <div className="flex flex-col items-start max-w-xs mr-auto">
              <div className="p-4 bg-white border border-stone-200 rounded-2xl rounded-tl-none flex items-center gap-2 shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-bounce [animation-delay:-0.3s]" />
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-bounce [animation-delay:-0.15s]" />
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-bounce" />
                <span className="text-[10px] font-mono text-amber-700 uppercase tracking-widest pl-1 font-bold">Advising...</span>
              </div>
            </div>
          )}
          <div ref={messageEndRef} />
        </div>

        {/* Dynamic Prompt Suggestions */}
        {messages.length === 1 && (
          <div className="px-4 py-2.5 border-t border-stone-100 bg-[#fdfbf9]">
            <p className="text-[9px] font-mono text-stone-400 tracking-wider mb-2 uppercase font-bold">Suggested questions:</p>
            <div className="flex flex-wrap gap-1.5">
              {SUGGESTED_PROMPTS.map((prompt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(prompt)}
                  className="px-2.5 py-1 text-[11px] font-sans font-medium text-stone-600 bg-white hover:bg-stone-50 border border-stone-200 rounded-full transition-all cursor-pointer text-left shadow-sm"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input Footer Area */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage(inputValue);
          }}
          className="p-4 bg-[#fdfbf9] border-t border-stone-200 flex items-center gap-2"
        >
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Ask our beauty experts..."
            disabled={isLoading}
            className="flex-1 bg-white border border-stone-200 focus:border-amber-500 focus:outline-none rounded-xl px-4 py-3 text-stone-800 text-sm font-sans placeholder-stone-400 tracking-wide transition-colors"
          />
          <button
            type="submit"
            disabled={isLoading || !inputValue.trim()}
            className="p-3 bg-stone-900 hover:bg-stone-800 text-white rounded-xl hover:opacity-90 active:scale-95 disabled:opacity-40 disabled:scale-100 transition-all cursor-pointer flex items-center justify-center shadow"
          >
            <Send className="w-4 h-4 text-amber-400" />
          </button>
        </form>
      </div>
    </>
  );
}
