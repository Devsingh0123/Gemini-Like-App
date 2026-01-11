import React from 'react'

import { useState } from "react";
import { Send, Plus, MessageSquare, Menu, X, MoreHorizontal, Pencil, Trash2, User,  } from "lucide-react";

const Home = () => {

     const [messages, setMessages] = useState([
        { id: 1, role: "assistant", content: "Hello! How can I help you today?" }
      ]);
      const [inputValue, setInputValue] = useState("");
      const [sidebarOpen, setSidebarOpen] = useState(true);
      const [conversations, setConversations] = useState([
        { id: 1, title: "Previous conversation" },
        { id: 2, title: "React project help" },
        { id: 3, title: "Tailwind CSS questions" },
      ]);
    
      const handleSend = () => {
        if (!inputValue.trim()) return;
        
        const newMessage = {
          id: messages.length + 1,
          role: "user",
          content: inputValue
        };
        
        setMessages([...messages, newMessage]);
        setInputValue("");
        
        // Simulate assistant response
        setTimeout(() => {
          setMessages(prev => [...prev, {
            id: prev.length + 1,
            role: "assistant",
            content: "This is a simulated response. In a real application, this would be connected to an AI backend."
          }]);
        }, 1000);
      };
    
      const handleKeyDown = (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
          e.preventDefault();
          handleSend();
        }
      };
    
    
  return (
          <div className="flex h-screen bg-[#212121] text-white">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? "w-[260px]" : "w-0"} bg-[#171717] flex flex-col transition-all duration-300 overflow-hidden`}>
        {/* New Chat Button */}
        <div className="p-2">
          <button className="flex items-center gap-2 w-full p-3 rounded-lg hover:bg-[#2f2f2f] transition-colors text-sm">
            <Plus className="w-4 h-4" />
            <span>New chat</span>
          </button>
        </div>
        
        {/* Conversations List */}
        <div className="flex-1 overflow-y-auto px-2">
          <div className="text-xs text-[#8e8e8e] px-3 py-2">Today</div>
          {conversations.map((conv) => (
            <div
              key={conv.id}
              className="group flex items-center gap-2 p-3 rounded-lg hover:bg-[#2f2f2f] cursor-pointer text-sm text-[#ececec] transition-colors"
            >
              <MessageSquare className="w-4 h-4 shrink-0" />
              <span className="truncate flex-1">{conv.title}</span>
              <div className="hidden group-hover:flex items-center gap-1">
                <button className="p-1 hover:bg-[#404040] rounded">
                  <Pencil className="w-3 h-3" />
                </button>
                <button className="p-1 hover:bg-[#404040] rounded">
                  <Trash2 className="w-3 h-3" />
                </button>
              </div>
            </div>
          ))}
        </div>
        
        {/* User Section */}
        <div className="border-t border-[#2f2f2f] p-2">
          <div className="flex items-center gap-2 p-3 rounded-lg hover:bg-[#2f2f2f] cursor-pointer">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
              <User className="w-4 h-4" />
            </div>
            <span className="text-sm flex-1">User</span>
            <MoreHorizontal className="w-4 h-4" />
          </div>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col relative">
        {/* Header */}
        <div className="flex items-center gap-2 p-2 border-b border-[#2f2f2f]">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-[#2f2f2f] rounded-lg transition-colors"
          >
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <span className="text-sm font-medium">Gemini</span>
        </div>

        {/* Messages Container */}
        <div className="flex-1 overflow-y-auto">
          <div className="max-w-3xl mx-auto py-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className="px-4 py-6"
              >
                <div className="flex gap-4 max-w-3xl mx-auto">
                  {/* Avatar */}
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                    message.role === "user" 
                      ? "bg-gradient-to-br from-purple-500 to-pink-500" 
                      : "bg-[#19c37d]"
                  }`}>
                    {message.role === "user" ? (
                      <User className="w-4 h-4" />
                    ) : (
                      <svg width="16" height="16" viewBox="0 0 41 41" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M37.5324 16.8707C37.9808 15.5241 38.1363 14.0974 37.9886 12.6859C37.8409 11.2744 37.3934 9.91076 36.676 8.68622C35.6126 6.83404 33.9882 5.3676 32.0373 4.4985C30.0864 3.62941 27.9098 3.40259 25.8215 3.85078C24.8796 2.7893 23.7219 1.94125 22.4257 1.36341C21.1295 0.785575 19.7249 0.491269 18.3058 0.500919C16.1708 0.495382 14.0893 1.16205 12.3614 2.40044C10.6335 3.63882 9.34853 5.38396 8.69016 7.38858C7.30266 7.64498 5.98975 8.17786 4.83615 8.95012C3.68256 9.72238 2.71397 10.7161 1.99173 11.8655C0.925757 13.7156 0.419691 15.8371 0.535655 17.9716C0.65162 20.1061 1.38468 22.1586 2.64402 23.8757C2.19561 25.2224 2.04015 26.649 2.18784 28.0605C2.33552 29.472 2.78296 30.8357 3.50041 32.0602C4.56381 33.9124 6.18822 35.3788 8.13911 36.2479C10.09 37.117 12.2666 37.3438 14.3549 36.8956C15.2968 37.9571 16.4545 38.8052 17.7507 39.383C19.0469 39.9608 20.4515 40.2551 21.8706 40.2455C24.0054 40.2499 26.0866 39.5823 27.8141 38.3429C29.5416 37.1035 30.8263 35.3576 31.4842 33.3523C32.8717 33.0959 34.1846 32.5631 35.3382 31.7908C36.4918 31.0186 37.4604 30.0248 38.1826 28.8754C39.2482 27.0265 39.7541 24.9064 39.6382 22.7734C39.5223 20.6403 38.7896 18.5893 37.5308 16.8731L37.5324 16.8707Z" fill="white"/>
                      </svg>
                    )}
                  </div>
                  
                  {/* Message Content */}
                  <div className="flex-1">
                    <div className="font-semibold text-sm mb-1">
                      {message.role === "user" ? "You" : "Gemini"}
                    </div>
                    <div className="text-[#d1d5db] text-sm leading-relaxed">
                      {message.content}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Input Area */}
        <div className="p-4 bg-[#212121]">
          <div className="max-w-3xl mx-auto">
            <div className="relative flex items-end bg-[#2f2f2f] rounded-2xl border border-[#424242] focus-within:border-[#565656]">
              <textarea
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Message Gemini"
                rows={1}
                className="flex-1 bg-transparent text-white placeholder-[#8e8e8e] resize-none p-4 pr-12 text-sm outline-none max-h-[200px] overflow-y-auto"
                style={{ minHeight: "52px" }}
              />
              <button
                onClick={handleSend}
                disabled={!inputValue.trim()}
                className={`absolute right-2 bottom-2 p-2 rounded-lg transition-colors ${
                  inputValue.trim()
                    ? "bg-white text-black hover:bg-gray-200"
                    : "bg-[#424242] text-[#8e8e8e] cursor-not-allowed"
                }`}
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-[#8e8e8e] text-center mt-2">
              Gemini can make mistakes. Check important info.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home