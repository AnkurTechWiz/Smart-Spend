import React, { useState, useEffect, useRef } from "react";
import { chatbotService } from "../services/api";
import Button from "../components/Button";
import Input from "../components/Input";
import ReactMarkdown from "react-markdown";

const ChatbotPage = () => {
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Hello! I am your AI financial advisor. Ask me anything about your spending, budget optimizations, or insights on your receipts." }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endOfMessagesRef = useRef(null);

  const scrollToBottom = () => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (e) => {
    e?.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = input;
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: userMessage }]);
    setLoading(true);

    try {
      const data = await chatbotService.query(userMessage);
      setMessages((prev) => [...prev, { role: "assistant", content: data.response }]);
    } catch (err) {
      setMessages((prev) => [...prev, { role: "assistant", content: "Sorry, I encountered an error. Please try again." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-8rem)] flex flex-col space-y-4 animate-fade-in">
      <div className="flex-shrink-0">
        <h1 className="font-display text-3xl font-bold text-white tracking-tight flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-aurora-purple to-aurora-blue flex items-center justify-center shadow-glass-glow">
            <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          AI Financial Advisor
        </h1>
        <p className="text-slate-muted mt-2 text-sm ml-13">Powered by advanced LLMs to analyze your SmartSpend data.</p>
      </div>

      <div className="flex-1 glass-panel flex flex-col overflow-hidden mb-4 relative">
        {/* Glow behind chat */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-aurora-purple/10 blur-[100px] rounded-full pointer-events-none"></div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth z-10">
          {messages.map((msg, index) => (
            <div key={index} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"} animate-slide-up`} style={{ animationDelay: '100ms' }}>
              <div className={`max-w-[80%] rounded-2xl px-5 py-4 ${
                  msg.role === "user" 
                  ? "bg-gradient-to-r from-aurora-purple to-aurora-pink text-white shadow-glass-glow rounded-tr-none" 
                  : "bg-white/5 border border-white/10 text-slate-primary rounded-tl-none backdrop-blur-md"
                }`}
              >
                {msg.role === "assistant" && (
                  <div className="flex items-center gap-2 mb-2 pb-2 border-b border-white/5">
                    <svg className="w-4 h-4 text-aurora-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-secondary">Advisor AI</span>
                  </div>
                )}
                <div className="prose prose-invert prose-sm prose-p:leading-relaxed prose-a:text-aurora-blue">
                  <ReactMarkdown>{msg.content}</ReactMarkdown>
                </div>
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start animate-fade-in z-10">
              <div className="bg-white/5 border border-white/10 rounded-2xl rounded-tl-none px-5 py-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-aurora-blue animate-bounce"></span>
                <span className="w-2 h-2 rounded-full bg-aurora-purple animate-bounce" style={{ animationDelay: "150ms" }}></span>
                <span className="w-2 h-2 rounded-full bg-aurora-pink animate-bounce" style={{ animationDelay: "300ms" }}></span>
              </div>
            </div>
          )}
          <div ref={endOfMessagesRef} />
        </div>

        <div className="p-4 border-t border-white/10 bg-background/50 backdrop-blur-xl z-10">
          <form onSubmit={handleSend} className="relative flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about your spending..."
              className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-3 text-white font-body text-sm focus:outline-none focus:border-aurora-purple/50 focus:bg-white/10 transition-all placeholder:text-slate-muted"
              disabled={loading}
            />
            <Button type="submit" variant="primary" disabled={!input.trim() || loading} className="absolute right-1 px-4 py-2 my-1 rounded-lg">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="-rotate-45 ml-1">
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ChatbotPage;
