import React from "react";

import { useState } from "react";
import { Send, Plus, Menu, X, MoreHorizontal, User } from "lucide-react";
import { GoogleGenAI } from "@google/genai";
import Answers from "./Answers";

const Home = () => {
  const [inputValue, setInputValue] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [result, setResult] = useState([]);
  const [loader, setLoader] = useState(false);
  const [error, setError] = useState("");

  const ai = new GoogleGenAI({
    apiKey: import.meta.env.VITE_API_KEY,
  });

  // let payload = {
  //   contents: [
  //     {
  //       parts: [
  //         {
  //           text: "Explain how AI works",
  //         },
  //       ],
  //     },
  //   ],
  // };
  const handleSend = async () => {
    setResult((prev) => [...prev, { role: "user", text: inputValue }]);

    setInputValue("");
    setLoader(true);
    try {
      // console.log(inputValue);

      // const response = await fetch(import.meta.env.VITE_API,{
      //   method : "POST",
      //   body:JSON.stringify(payload)

      // })
      // let res = await response.json()
      // console.log(res);

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: inputValue,
      });

      const text = response?.candidates?.[0]?.content?.parts?.[0]?.text;
      // console.log(data);
      if (!text) throw new Error("Empty response from AI");

      setResult((prev) => [...prev, { role: "ai", text: text }]);
      setLoader(false);
    } catch (error) {
      const message =
        error?.error?.message || "API error. Please try again later.";

      setError(message);
      setLoader(false);
    }
  };

  return (
    <div className="flex h-screen bg-[#F0F4F8] ">
      {/* Sidebar */}
      <div
        className={`${
          sidebarOpen ? "w-[260px]" : "w-0"
        } bg-[#E9EEF6] flex flex-col transition-all duration-300 overflow-hidden`}
      >
        {/* New Chat Button */}
        <div className="p-2">
          <button className="flex items-center gap-2 w-full p-3 rounded-lg hover:bg-[#DCE1E9] transition-colors text-sm">
            <Plus className="w-4 h-4" />
            <span>New chat</span>
          </button>
        </div>

        {/* Conversations List */}
        <div className="flex-1 overflow-y-auto px-2">
          <div className="text-xs text-[#8e8e8e] px-3 py-2">Today</div>
          {result.map((msg, i) => (
            <div
              key={i}
              className={`flex mb-1 ${msg.role === "user" && "justify-start"}`}
            >
              <div
                className="px-4 py-2 rounded-2xl text-sm bg-gray-200 text-gray-800 "
              >
                {msg.role === "user" && msg.text}
              </div>
            </div>
          ))}
        </div>

        {/* User Profile Section */}
        <div className="border-t border-[##DCE1E9] p-2">
          <div className="flex items-center gap-2 p-3 rounded-lg hover:bg-[#DCE1E9] cursor-pointer">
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
        <div className="flex items-center gap-2 p-2 border-b border-[#DCE1E9]">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-[#DCE1E9] rounded-lg transition-colors"
          >
            {sidebarOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
          <span className="text-sm font-medium">Gemini</span>
        </div>

        {/* Messages Container */}
        <div className="flex-1 overflow-y-auto">
          <div className="max-w-3xl mx-auto py-4">
            {error && (
              <div className="mt-4 rounded-md border border-red-300 bg-red-50 p-3">
                <p className="text-sm text-red-700 font-medium">⚠️ {error}</p>
              </div>
            )}

            {result.map((msg, i) => (
              <div
                key={i}
                className={`flex mb-3 ${
                  msg.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[70%] px-4 py-2 rounded-2xl text-sm ${
                    msg.role === "user"
                      ? "bg-blue-600 text-white rounded-br-none"
                      : "bg-gray-200 text-gray-800 rounded-bl-none"
                  }`}
                >
                  {msg.role === "ai" ? <Answers ans={msg.text} /> : msg.text}
                </div>
              </div>
            ))}

            {loader && (
              <div className="mt-4 flex items-start gap-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-xs">
                  AI
                </div>

                <div className="bg-gray-100 rounded-xl px-4 py-2 text-sm text-gray-700 animate-pulse">
                  Thinking…
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Input Area */}
        <div className="p-4 bg-[#F0F4F8]">
          <div className="max-w-3xl mx-auto">
            <div className="relative flex items-end bg-[#FFFFFF] rounded-2xl border border-[#424242] focus-within:border-[#565656]">
              <textarea
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Message Gemini"
                rows={1}
                className="flex-1 bg-transparent resize-none p-4 pr-12 text-sm outline-none max-h-[200px] overflow-y-auto"
                style={{ minHeight: "52px" }}
              />
              <button
                onClick={handleSend}
                className="absolute right-2 bottom-2 p-2 rounded-lg transition-colors bg-white hover:bg-gray-600 text-[#8e8e8e] cursor-pointer"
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
  );
};

export default Home;
