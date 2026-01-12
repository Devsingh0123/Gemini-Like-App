import React from 'react'

import { useState } from "react";
import { Send, Plus, MessageSquare, Menu, X, MoreHorizontal, Pencil, Trash2, User,  } from "lucide-react";

const Home = () => {

     const [messages, setMessages] = useState([]);
      const [inputValue, setInputValue] = useState("");
      const [sidebarOpen, setSidebarOpen] = useState(true);
      
    
      const handleSend = () => {
      setMessages(messages);
        setInputValue("");
        
      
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
          hiiiiiiiiiiiiiiiiiiiiiii
            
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
                      <div>G</div>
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
                onKeyDown={handleSend}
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
              Gemini can make mistakes.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home