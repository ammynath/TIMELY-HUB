import React, { useState, useRef, useEffect } from "react";
import { FaPaperPlane } from "react-icons/fa";

const ChatPage: React.FC = () => {
  const [messages, setMessages] = useState([
    { sender: "user", message: "Hey Grace, how's it going?" },
    { sender: "ai", message: "Hi Jack! I'm doing well, thanks. Can't wait for the weekend!" },
    { sender: "user", message: "I know, right? Weekend plans are the best. Any exciting plans on your end?" },
    { sender: "ai", message: "Absolutely! I'm thinking of going for a hike on Saturday. How about you?" },
  ]);

  const [input, setInput] = useState("");

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages((prev) => [...prev, { sender: "user", message: input }]);
    setInput("");
   
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { sender: "ai", message: "Nice! I received: " + input },
      ]);
    }, 800);
  };

  return (
    <div className="flex items-center justify-center bg-gray-100 min-h-screen">
      <div className="flex flex-col w-full max-w-2xl h-[500px] bg-white rounded-2xl shadow-2xl overflow-hidden">

        <header className="p-6 bg-[#0D9165] text-white text-center font-semibold text-xl">
          AI Chat
        </header>

        <main className="flex-1 overflow-y-auto p-6">
          {messages.map((chat, index) => {
            const prevSender = index > 0 ? messages[index - 1].sender : null;
            const isNewBlock = prevSender !== chat.sender;
            const isUser = chat.sender === "user";

            return (
              <div
                key={index}
                className={`${isNewBlock ? "mt-6" : "mt-2"} flex ${
                  isUser ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[80%] px-5 py-3 rounded-2xl text-base ${
                    isUser
                      ? "bg-[#0D9165] text-white rounded-br-none"
                      : "bg-gray-200 text-gray-900 rounded-bl-none"
                  }`}
                >
                  {chat.message}
                </div>
              </div>
            );
          })}
          <div ref={messagesEndRef} />
        </main>

       
        <footer className="p-5 flex items-center gap-3 ">
          <input
            type="text"
            placeholder="Type a message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            className="flex-1 border border-gray-200 shadow-md rounded-full px-4 py-2 text-base focus:outline-none"
          />
          <button
            onClick={handleSend}
            className="bg-[#0D9165] hover:bg-[#1ebe5d] text-white p-3 rounded-full shadow-md flex items-center justify-center"
            aria-label="Send message"
          >
            <FaPaperPlane className="text-xl" />
          </button>
        </footer>
      </div>
    </div>
  );
};

export default ChatPage;
